package com.japanconnect.repository;
import com.japanconnect.model.EventItem;
import org.springframework.data.jpa.repository.JpaRepository;
public interface EventRepository extends JpaRepository<EventItem, Long> {}
