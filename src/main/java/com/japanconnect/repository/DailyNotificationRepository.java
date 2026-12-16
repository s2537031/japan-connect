package com.japanconnect.repository;

import com.japanconnect.model.DailyNotification;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.util.List;

public interface DailyNotificationRepository extends JpaRepository<DailyNotification, Long> {
    List<DailyNotification> findByUserIdOrderByCreatedAtDesc(Long userId);
    List<DailyNotification> findByUserIdAndNotifyDate(Long userId, LocalDate notifyDate);
}
