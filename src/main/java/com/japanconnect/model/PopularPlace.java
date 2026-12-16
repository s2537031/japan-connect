package com.japanconnect.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "popular_places")
public class PopularPlace {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String japaneseName;
    private String region;
    private String category;

    @Column(length = 1200)
    private String description;

    private String accessInfo;
    private String bestTime;
    private String imageUrl;
    private String emoji = "🗾";
    private int likesCount = 0;

    @Column(length = 2000)
    private String likedByHandles = "";

    public PopularPlace() {}

    public PopularPlace(String name, String japaneseName, String region, String category,
                        String description, String accessInfo, String bestTime,
                        String imageUrl, String emoji) {
        this.name = name;
        this.japaneseName = japaneseName;
        this.region = region;
        this.category = category;
        this.description = description;
        this.accessInfo = accessInfo;
        this.bestTime = bestTime;
        this.imageUrl = imageUrl;
        this.emoji = emoji;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getJapaneseName() { return japaneseName; }
    public void setJapaneseName(String japaneseName) { this.japaneseName = japaneseName; }
    public String getRegion() { return region; }
    public void setRegion(String region) { this.region = region; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getAccessInfo() { return accessInfo; }
    public void setAccessInfo(String accessInfo) { this.accessInfo = accessInfo; }
    public String getBestTime() { return bestTime; }
    public void setBestTime(String bestTime) { this.bestTime = bestTime; }
    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }
    public String getEmoji() { return emoji; }
    public void setEmoji(String emoji) { this.emoji = emoji; }
    public int getLikesCount() { return likesCount; }
    public void setLikesCount(int likesCount) { this.likesCount = likesCount; }
    public String getLikedByHandles() { return likedByHandles; }
    public void setLikedByHandles(String likedByHandles) { this.likedByHandles = likedByHandles; }
}