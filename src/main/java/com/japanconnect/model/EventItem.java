package com.japanconnect.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "events")
public class EventItem {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;
    private String eventDate;
    private String location;
    private String mapQuery;

    @Column(length = 1200)
    private String description;

    private int attendeesCount = 0;

    @Column(length = 2000)
    private String attendeeHandles = "";

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getEventDate() { return eventDate; }
    public void setEventDate(String eventDate) { this.eventDate = eventDate; }
    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }
    public String getMapQuery() { return mapQuery; }
    public void setMapQuery(String mapQuery) { this.mapQuery = mapQuery; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public int getAttendeesCount() { return attendeesCount; }
    public void setAttendeesCount(int attendeesCount) { this.attendeesCount = attendeesCount; }
    public String getAttendeeHandles() { return attendeeHandles; }
    public void setAttendeeHandles(String attendeeHandles) { this.attendeeHandles = attendeeHandles; }
}