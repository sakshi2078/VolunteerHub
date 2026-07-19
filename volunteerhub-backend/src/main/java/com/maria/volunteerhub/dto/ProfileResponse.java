package com.maria.volunteerhub.dto;

public class ProfileResponse {

    private Long id;
    private String name;
    private String email;
    private String phone;
    private String city;
    private String role;

    private int totalEvents;
    private int totalVolunteers;

    public ProfileResponse() {
    }

    public ProfileResponse(int totalVolunteers, int totalEvents, String role, String city, String phone, String email, String name, Long id) {
        this.totalVolunteers = totalVolunteers;
        this.totalEvents = totalEvents;
        this.role = role;
        this.city = city;
        this.phone = phone;
        this.email = email;
        this.name = name;
        this.id = id;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public int getTotalVolunteers() {
        return totalVolunteers;
    }

    public void setTotalVolunteers(int totalVolunteers) {
        this.totalVolunteers = totalVolunteers;
    }

    public int getTotalEvents() {
        return totalEvents;
    }

    public void setTotalEvents(int totalEvents) {
        this.totalEvents = totalEvents;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public String getCity() {
        return city;
    }

    public void setCity(String city) {
        this.city = city;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }
}