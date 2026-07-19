package com.maria.volunteerhub.dto;

public class AdminDashboardResponse {
    private int totalUsers;
    private int totalNGOs;
    private int totalEvents;
    private int openEvents;
    private int closedEvents;

    public AdminDashboardResponse() {
    }

    public AdminDashboardResponse(int totalUsers,
                                  int totalNGOs,
                                  int totalEvents,
                                  int openEvents,
                                  int closedEvents) {

        this.totalUsers = totalUsers;
        this.totalNGOs = totalNGOs;
        this.totalEvents = totalEvents;
        this.openEvents = openEvents;
        this.closedEvents = closedEvents;
    }

    public int getTotalUsers() {
        return totalUsers;
    }

    public void setTotalUsers(int totalUsers) {
        this.totalUsers = totalUsers;
    }

    public int getClosedEvents() {
        return closedEvents;
    }

    public void setClosedEvents(int closedEvents) {
        this.closedEvents = closedEvents;
    }

    public int getOpenEvents() {
        return openEvents;
    }

    public void setOpenEvents(int openEvents) {
        this.openEvents = openEvents;
    }

    public int getTotalEvents() {
        return totalEvents;
    }

    public void setTotalEvents(int totalEvents) {
        this.totalEvents = totalEvents;
    }

    public int getTotalNGOs() {
        return totalNGOs;
    }

    public void setTotalNGOs(int totalNGOs) {
        this.totalNGOs = totalNGOs;
    }
}
