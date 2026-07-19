package com.maria.volunteerhub.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.maria.volunteerhub.enums.EventStatus;
import jakarta.persistence.*;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDate;
import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name = "events")
public class Event {

    @ManyToMany(mappedBy = "events")
    @JsonIgnore
    private Set<User> volunteers = new HashSet<>();

    @ManyToOne
    @JoinColumn(name = "ngo_id")
    @JsonIgnoreProperties({"events"})
    private User ngo;

    public User getNgo() {
        return ngo;
    }

    public void setNgo(User ngo) {
        this.ngo = ngo;
    }

    public Set<User> getVolunteers() {
        return volunteers;
    }

    public void setVolunteers(Set<User> volunteers) {
        this.volunteers = volunteers;
    }

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Title is required")
    private String title;

    @NotBlank(message = "Description is required")
    private String description;

    @NotBlank(message = "Location is required")
    private String location;

    @NotBlank(message = "City is required")
    private String city;

    @NotNull(message = "Date is required")
    private LocalDate date;

    @Min(value = 1, message = "Maximum volunteers must be at least 1")
    private int maxVolunteers;

    private String requiredSkills;

    @Enumerated(EnumType.STRING)
    private EventStatus status;

    private int volunteerHours;

    public Event() {
    }

    public Event(Long id, String title, String description, String location, String city, LocalDate date, int maxVolunteers, String requiredSkills, EventStatus status) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.location = location;
        this.city = city;
        this.date = date;
        this.maxVolunteers = maxVolunteers;
        this.requiredSkills = requiredSkills;
        this.status = status;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getCity() {
        return city;
    }

    public void setCity(String city) {
        this.city = city;
    }

    public LocalDate getDate() {
        return date;
    }

    public void setDate(LocalDate date) {
        this.date = date;
    }

    public int getMaxVolunteers() {
        return maxVolunteers;
    }

    public void setMaxVolunteers(int maxVolunteers) {
        this.maxVolunteers = maxVolunteers;
    }

    public String getRequiredSkills() {
        return requiredSkills;
    }

    public void setRequiredSkills(String requiredSkills) {
        this.requiredSkills = requiredSkills;
    }

    public EventStatus getStatus() {
        return status;
    }

    public void setStatus(EventStatus status) {
        this.status = status;
    }

    @Transient
    public int getCurrentVolunteers() {
        return volunteers == null ? 0 : volunteers.size();
    }
}
