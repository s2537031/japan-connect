package com.japanconnect.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "live_rooms")
public class LiveRoom {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;
    private String hostName;
    private String hostHandle;
    private String topic = "General Q&A";
    private String scheduledTime = "Live Now";
    private int maxSeats = 10;
    private int listenersCount = 1;

    @Column(length = 2000)
    private String bookedHandles = "";

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getHostName() { return hostName; }
    public void setHostName(String hostName) { this.hostName = hostName; }
    public String getHostHandle() { return hostHandle; }
    public void setHostHandle(String hostHandle) { this.hostHandle = hostHandle; }
    public String getTopic() { return topic; }
    public void setTopic(String topic) { this.topic = topic; }
    public String getScheduledTime() { return scheduledTime; }
    public void setScheduledTime(String scheduledTime) { this.scheduledTime = scheduledTime; }
    public int getMaxSeats() { return maxSeats; }
    public void setMaxSeats(int maxSeats) { this.maxSeats = maxSeats; }
    public int getListenersCount() { return listenersCount; }
    public void setListenersCount(int listenersCount) { this.listenersCount = listenersCount; }
    public String getBookedHandles() { return bookedHandles; }
    public void setBookedHandles(String bookedHandles) { this.bookedHandles = bookedHandles; }
}