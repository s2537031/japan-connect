package com.japanconnect.controller;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.Random;
import java.util.Set;

import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.japanconnect.model.ChatMessage;
import com.japanconnect.model.DailyNotification;
import com.japanconnect.model.EventItem;
import com.japanconnect.model.PopularPlace;
import com.japanconnect.model.Post;
import com.japanconnect.model.ShortVideo;
import com.japanconnect.model.User;
import com.japanconnect.repository.ChatMessageRepository;
import com.japanconnect.repository.DailyNotificationRepository;
import com.japanconnect.repository.EventRepository;
import com.japanconnect.repository.PopularPlaceRepository;
import com.japanconnect.repository.PostRepository;
import com.japanconnect.repository.ShortVideoRepository;
import com.japanconnect.repository.UserRepository;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class ApiController {

    private final UserRepository userRepo;
    private final PostRepository postRepo;
    private final VoiceRoomRepository roomRepo;
    private final ShortVideoRepository videoRepo;
    private final EventRepository eventRepo;
    private final ChatMessageRepository chatRepo;
    private final DailyNotificationRepository notificationRepo;
    private final PopularPlaceRepository placeRepo;

    private static final List<String[]> DAILY_NOTIFICATION_TEMPLATES = List.of(
        new String[]{"Visa & Residence", "Check Residence Card Expiration", "Remember to apply for visa extension up to 3 months before your Residence Card expires."},
        new String[]{"Daily Life", "Garbage Sorting Reminder", "Check your ward's burnable, plastic, and bottle collection days before putting bags out by 8:00 AM."},
        new String[]{"Emergency Prep", "Save Emergency & Medical Numbers", "Keep 110 (Police), 119 (Ambulance/Fire), and #7119 (24h Medical Consultation) saved on speed dial."},
        new String[]{"Japanese Phrase", "Useful Phrase: 助けてください", "Say 'Tasukete kudasai' (Please help me) or 'Sumimasen' (Excuse me) when asking station staff for help."},
        new String[]{"Community", "Ask Seniors in Live Sessions", "Join or book a seat in a Live session to ask experienced seniors about part-time jobs, housing, and city hall."},
        new String[]{"City Hall", "MyNumber & Health Insurance", "Always carry your Health Insurance Card (or MyNumber insurance card) when visiting any clinic or hospital."}
    );

    public ApiController(UserRepository userRepo,
                         PostRepository postRepo,
                         VoiceRoomRepository roomRepo,
                         ShortVideoRepository videoRepo,
                         EventRepository eventRepo,
                         ChatMessageRepository chatRepo,
                         DailyNotificationRepository notificationRepo,
                         PopularPlaceRepository placeRepo) {
        this.userRepo = userRepo;
        this.postRepo = postRepo;
        this.roomRepo = roomRepo;
        this.videoRepo = videoRepo;
        this.eventRepo = eventRepo;
        this.chatRepo = chatRepo;
        this.notificationRepo = notificationRepo;
        this.placeRepo = placeRepo;
    }

    // ================= AUTHENTICATION =================

    @PostMapping("/auth/register")
    public ResponseEntity<?> register(@RequestBody Map<String, String> body) {
        String email = body.getOrDefault("email", "").trim().toLowerCase();
        String password = body.getOrDefault("password", "");
        String username = body.getOrDefault("username", "").trim();
        String preferredLanguage = body.getOrDefault("preferredLanguage", "en").trim();

        if (email.isEmpty() || password.isEmpty() || username.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("error", "Username, email, and password are required."));
        }
        if (userRepo.findByEmail(email).isPresent()) {
            return ResponseEntity.badRequest().body(Map.of("error", "An account with this email already exists."));
        }

        User u = new User();
        u.setUsername(username);
        u.setEmail(email);
        u.setPassword(password);
        u.setHandle("@" + username.toLowerCase().replaceAll("[^a-z0-9]", "") + (100 + new Random().nextInt(900)));
        u.setBio("New member on Japan Connect!");
        u.setPreferredLanguage(preferredLanguage.isEmpty() ? "en" : preferredLanguage);
        u.setAvatarUrl("");
        u.setCoverUrl("");
        return ResponseEntity.ok(userRepo.save(u));
    }

    @PostMapping("/auth/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> body) {
        String email = body.getOrDefault("email", "").trim().toLowerCase();
        String password = body.getOrDefault("password", "");

        Optional<User> opt = userRepo.findByEmail(email);
        if (opt.isEmpty() || !opt.get().getPassword().equals(password)) {
            return ResponseEntity.status(401).body(Map.of("error", "Invalid email or password."));
        }
        return ResponseEntity.ok(opt.get());
    }

    // ================= USERS & PROFILE PHOTOS =================

    @GetMapping("/users")
    public List<User> getAllUsers() {
        return userRepo.findAll();
    }

    @PutMapping("/users/{id}")
    public User updateUser(@PathVariable Long id, @RequestBody User req) {
        User u = userRepo.findById(id).orElseThrow();
        if (req.getUsername() != null && !req.getUsername().trim().isEmpty()) {
            u.setUsername(req.getUsername().trim());
        }
        if (req.getBio() != null) {
            u.setBio(req.getBio().trim());
        }
        if (req.getPreferredLanguage() != null && !req.getPreferredLanguage().trim().isEmpty()) {
            u.setPreferredLanguage(req.getPreferredLanguage().trim());
        }
        if (req.getAvatarUrl() != null) {
            u.setAvatarUrl(req.getAvatarUrl().trim());
        }
        if (req.getCoverUrl() != null) {
            u.setCoverUrl(req.getCoverUrl().trim());
        }
        return userRepo.save(u);
    }

    @PostMapping("/users/{id}/follow")
    public User followUser(@PathVariable Long id, @RequestBody(required = false) Map<String, String> body) {
        User target = userRepo.findById(id).orElseThrow();
        String followerHandle = body != null ? body.getOrDefault("followerHandle", "").trim() : "";

        if (!followerHandle.isEmpty()) {
            Optional<User> followerOpt = userRepo.findByHandle(followerHandle);
            if (followerOpt.isPresent()) {
                User follower = followerOpt.get();
                Set<String> following = parseCsv(follower.getFollowingHandles());
                if (following.contains(target.getHandle())) {
                    following.remove(target.getHandle());
                    target.setFollowersCount(Math.max(0, target.getFollowersCount() - 1));
                } else {
                    following.add(target.getHandle());
                    target.setFollowersCount(target.getFollowersCount() + 1);
                }
                follower.setFollowingHandles(String.join(",", following));
                userRepo.save(follower);
                return userRepo.save(target);
            }
        }

        target.setFollowersCount(target.getFollowersCount() + 1);
        return userRepo.save(target);
    }

    // ================= POSTS & THREADED COMMENTS =================

    @GetMapping("/posts")
    public List<Post> getAllPosts() {
        return postRepo.findAll(Sort.by(Sort.Direction.DESC, "id"));
    }

    @PostMapping("/posts")
    public Post createPost(@RequestBody Post post) {
        if (post.getCreatedAt() == null || post.getCreatedAt().isEmpty()) {
            post.setCreatedAt(LocalDateTime.now().toString());
        }
        if (post.getCommentsJson() == null || post.getCommentsJson().isEmpty()) {
            post.setCommentsJson("[]");
        }
        return postRepo.save(post);
    }

    @PostMapping("/posts/{id}/like")
    public Post toggleLikePost(@PathVariable Long id, @RequestBody(required = false) Map<String, String> body) {
        Post p = postRepo.findById(id).orElseThrow();
        String handle = body != null ? body.getOrDefault("handle", "").trim() : "";
        Set<String> liked = parseCsv(p.getLikedByHandles());

        if (!handle.isEmpty()) {
            if (liked.contains(handle)) {
                liked.remove(handle);
            } else {
                liked.add(handle);
            }
            p.setLikedByHandles(String.join(",", liked));
            p.setLikesCount(liked.size());
        } else {
            p.setLikesCount(p.getLikesCount() + 1);
        }
        return postRepo.save(p);
    }

    @PostMapping("/posts/{id}/comment")
    public Post commentPost(@PathVariable Long id, @RequestBody Map<String, String> body) {
        Post p = postRepo.findById(id).orElseThrow();
        if (body.containsKey("commentsJson")) {
            p.setCommentsJson(body.get("commentsJson"));
        } else {
            String comment = body.getOrDefault("comment", "").trim();
            if (!comment.isEmpty()) {
                String existing = p.getCommentsJson() == null ? "" : p.getCommentsJson();
                p.setCommentsJson(existing.isEmpty() ? comment : existing + "||" + comment);
            }
        }
        return postRepo.save(p);
    }

    @DeleteMapping("/posts/{id}")
    public void deletePost(@PathVariable Long id) {
        postRepo.deleteById(id);
    }

    // ================= LIVE ROOMS & BOOKINGS =================

    @GetMapping("/rooms")
    public List<VoiceRoom> getRooms() {
        return roomRepo.findAll(Sort.by(Sort.Direction.DESC, "id"));
    }

    @PostMapping("/rooms")
    public VoiceRoom createRoom(@RequestBody VoiceRoom room) {
        if (room.getTopic() == null || room.getTopic().isEmpty()) {
            room.setTopic("General Q&A");
        }
        if (room.getScheduledTime() == null || room.getScheduledTime().isEmpty()) {
            room.setScheduledTime("Live Now");
        }
        if (room.getMaxSeats() <= 0) {
            room.setMaxSeats(10);
        }
        return roomRepo.save(room);
    }

    @PostMapping("/rooms/{id}/book")
    public ResponseEntity<?> toggleBookRoom(@PathVariable Long id, @RequestBody Map<String, String> body) {
        VoiceRoom room = roomRepo.findById(id).orElseThrow();
        String handle = body.getOrDefault("handle", "").trim();
        if (handle.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("error", "User handle is required."));
        }

        Set<String> booked = parseCsv(room.getBookedHandles());
        if (booked.contains(handle)) {
            booked.remove(handle);
        } else {
            if (booked.size() >= room.getMaxSeats()) {
                return ResponseEntity.badRequest().body(Map.of("error", "All seats for this session are full."));
            }
            booked.add(handle);
        }
        room.setBookedHandles(String.join(",", booked));
        room.setListenersCount(Math.max(1, booked.size()));
        return ResponseEntity.ok(roomRepo.save(room));
    }

    @DeleteMapping("/rooms/{id}")
    public void closeRoom(@PathVariable Long id) {
        roomRepo.deleteById(id);
    }

    // ================= TIKTOK-STYLE SHORT VIDEOS =================

    @GetMapping("/videos")
    public List<ShortVideo> getVideos() {
        return videoRepo.findAll(Sort.by(Sort.Direction.DESC, "id"));
    }

    @PostMapping("/videos")
    public ShortVideo addVideo(@RequestBody ShortVideo video) {
        return videoRepo.save(video);
    }

    @PostMapping("/videos/{id}/like")
    public ShortVideo toggleLikeVideo(@PathVariable Long id, @RequestBody(required = false) Map<String, String> body) {
        ShortVideo v = videoRepo.findById(id).orElseThrow();
        String handle = body != null ? body.getOrDefault("handle", "").trim() : "";
        Set<String> liked = parseCsv(v.getLikedByHandles());

        if (!handle.isEmpty()) {
            if (liked.contains(handle)) {
                liked.remove(handle);
            } else {
                liked.add(handle);
            }
            v.setLikedByHandles(String.join(",", liked));
            v.setLikesCount(liked.size());
        } else {
            v.setLikesCount(v.getLikesCount() + 1);
        }
        return videoRepo.save(v);
    }

    @DeleteMapping("/videos/{id}")
    public void deleteVideo(@PathVariable Long id) {
        videoRepo.deleteById(id);
    }

    // ================= EVENTS & MAPS =================

    @GetMapping("/events")
    public List<EventItem> getEvents() {
        return eventRepo.findAll(Sort.by(Sort.Direction.DESC, "id"));
    }

    @PostMapping("/events")
    public EventItem createEvent(@RequestBody EventItem event) {
        if (event.getMapQuery() == null || event.getMapQuery().isEmpty()) {
            event.setMapQuery(event.getLocation());
        }
        return eventRepo.save(event);
    }

    @PostMapping("/events/{id}/join")
    public EventItem toggleJoinEvent(@PathVariable Long id, @RequestBody(required = false) Map<String, String> body) {
        EventItem e = eventRepo.findById(id).orElseThrow();
        String handle = body != null ? body.getOrDefault("handle", "").trim() : "";
        Set<String> attendees = parseCsv(e.getAttendeeHandles());

        if (!handle.isEmpty()) {
            if (attendees.contains(handle)) {
                attendees.remove(handle);
            } else {
                attendees.add(handle);
            }
            e.setAttendeeHandles(String.join(",", attendees));
            e.setAttendeesCount(attendees.size());
        } else {
            e.setAttendeesCount(e.getAttendeesCount() + 1);
        }
        return eventRepo.save(e);
    }

    // ================= POPULAR PLACES IN JAPAN =================

    @GetMapping("/places")
    public List<PopularPlace> getPopularPlaces() {
        return placeRepo.findAll(Sort.by(Sort.Direction.DESC, "likesCount", "id"));
    }

    @PostMapping("/places")
    public PopularPlace addPopularPlace(@RequestBody PopularPlace place) {
        if (place.getCategory() == null || place.getCategory().isEmpty()) {
            place.setCategory("City & Culture");
        }
        if (place.getEmoji() == null || place.getEmoji().isEmpty()) {
            place.setEmoji("🗾");
        }
        return placeRepo.save(place);
    }

    @PostMapping("/places/{id}/like")
    public PopularPlace toggleLikePlace(@PathVariable Long id, @RequestBody(required = false) Map<String, String> body) {
        PopularPlace place = placeRepo.findById(id).orElseThrow();
        String handle = body != null ? body.getOrDefault("handle", "").trim() : "";
        Set<String> liked = parseCsv(place.getLikedByHandles());

        if (!handle.isEmpty()) {
            if (liked.contains(handle)) {
                liked.remove(handle);
            } else {
                liked.add(handle);
            }
            place.setLikedByHandles(String.join(",", liked));
            place.setLikesCount(liked.size());
        } else {
            place.setLikesCount(place.getLikesCount() + 1);
        }
        return placeRepo.save(place);
    }

    // ================= CHAT MESSAGES =================

    @GetMapping("/chat")
    public List<ChatMessage> getMessages() {
        return chatRepo.findAll(Sort.by(Sort.Direction.ASC, "id"));
    }

    @PostMapping("/chat")
    public ChatMessage sendMessage(@RequestBody ChatMessage msg) {
        if (msg.getSentAt() == null || msg.getSentAt().isEmpty()) {
            msg.setSentAt(LocalDateTime.now().toString());
        }
        return chatRepo.save(msg);
    }

    // ================= DAILY RANDOM NOTIFICATIONS =================

    @GetMapping("/notifications/daily")
    public List<DailyNotification> getDailyNotifications(@RequestParam Long userId) {
        String today = LocalDate.now().toString();
        if (notificationRepo.findByUserIdAndNotifyDate(userId, today).isEmpty()) {
            notificationRepo.save(buildRandomNotification(userId, today));
        }
        return notificationRepo.findByUserIdOrderByIdDesc(userId);
    }

    @PostMapping("/notifications/daily/random")
    public DailyNotification triggerRandomNotification(@RequestParam Long userId) {
        String today = LocalDate.now().toString();
        return notificationRepo.save(buildRandomNotification(userId, today));
    }

    @PostMapping("/notifications/{id}/read")
    public DailyNotification markNotificationRead(@PathVariable Long id) {
        DailyNotification n = notificationRepo.findById(id).orElseThrow();
        n.setReadFlag(true);
        return notificationRepo.save(n);
    }

    private DailyNotification buildRandomNotification(Long userId, String dateStr) {
        String[] chosen = DAILY_NOTIFICATION_TEMPLATES.get(new Random().nextInt(DAILY_NOTIFICATION_TEMPLATES.size()));
        DailyNotification n = new DailyNotification();
        n.setUserId(userId);
        n.setCategory(chosen[0]);
        n.setTitle(chosen[1]);
        n.setMessage(chosen[2]);
        n.setNotifyDate(dateStr);
        n.setReadFlag(false);
        return n;
    }

    private Set<String> parseCsv(String csv) {
        Set<String> set = new LinkedHashSet<>();
        if (csv == null || csv.trim().isEmpty()) return set;
        for (String s : csv.split(",")) {
            String trimmed = s.trim();
            if (!trimmed.isEmpty()) set.add(trimmed);
        }
        return set;
    }
}