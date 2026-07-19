package com.maria.volunteerhub.dto;

import com.maria.volunteerhub.entity.Event;

import java.util.List;

public class NgoDashboardResponse {

    private String ngoName;
    private int totalEvents;
    private int openEvents;
    private int closedEvents;
    private int totalVolunteers;
    private List<Event> recentEvents;

    public NgoDashboardResponse() {
    }

    public NgoDashboardResponse(String ngoName,
                                int totalEvents,
                                int openEvents,
                                int closedEvents,
                                int totalVolunteers,
                                List<Event> recentEvents) {

        this.ngoName = ngoName;
        this.totalEvents = totalEvents;
        this.openEvents = openEvents;
        this.closedEvents = closedEvents;
        this.totalVolunteers = totalVolunteers;
        this.recentEvents = recentEvents;
    }

    public String getNgoName() {
        return ngoName;
    }

    public void setNgoName(String ngoName) {
        this.ngoName = ngoName;
    }

    public int getTotalEvents() {
        return totalEvents;
    }

    public void setTotalEvents(int totalEvents) {
        this.totalEvents = totalEvents;
    }

    public int getOpenEvents() {
        return openEvents;
    }

    public void setOpenEvents(int openEvents) {
        this.openEvents = openEvents;
    }

    public int getClosedEvents() {
        return closedEvents;
    }

    public void setClosedEvents(int closedEvents) {
        this.closedEvents = closedEvents;
    }

    public int getTotalVolunteers() {
        return totalVolunteers;
    }

    public void setTotalVolunteers(int totalVolunteers) {
        this.totalVolunteers = totalVolunteers;
    }

    public List<Event> getRecentEvents() {
        return recentEvents;
    }

    public void setRecentEvents(List<Event> recentEvents) {
        this.recentEvents = recentEvents;
    }
}