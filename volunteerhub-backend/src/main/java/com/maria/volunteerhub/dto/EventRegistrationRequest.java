package com.maria.volunteerhub.dto;

public class EventRegistrationRequest {

    private Long userId;
    private Long eventId;

    public EventRegistrationRequest() {
    }

    public EventRegistrationRequest(Long userId, Long eventId) {
        this.userId = userId;
        this.eventId = eventId;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public Long getEventId() {
        return eventId;
    }

    public void setEventId(Long eventId) {
        this.eventId = eventId;
    }
}