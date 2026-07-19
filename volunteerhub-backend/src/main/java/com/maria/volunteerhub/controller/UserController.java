package com.maria.volunteerhub.controller;

import com.maria.volunteerhub.dto.AdminDashboardResponse;
import com.maria.volunteerhub.dto.LoginRequest;
import com.maria.volunteerhub.dto.LoginResponse;
import com.maria.volunteerhub.dto.ProfileResponse;
import com.maria.volunteerhub.entity.Event;
import com.maria.volunteerhub.entity.User;
import com.maria.volunteerhub.service.EventService;
import com.maria.volunteerhub.service.UserService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Set;

@RestController
@RequestMapping("/users")
public class UserController {

    private final UserService userService;
    private final EventService eventService;

    public UserController(UserService userService, EventService eventService) {
        this.userService = userService;
        this.eventService = eventService;
    }

    @PostMapping("/register")
    public User register(@Valid @RequestBody User user){
        return userService.registerUser(user);
    }

    @PostMapping("/login")
    public LoginResponse login(@Valid @RequestBody LoginRequest loginRequest){
        return userService.loginUser(loginRequest);
    }

    @GetMapping("/{userId}/events")
    public Set<Event> getRegisteredEvents(@PathVariable Long userId){
        return userService.getRegisteredEvents(userId);
    }

    @DeleteMapping("/{userId}/events/{eventId}")
    public String cancelRegistration(@PathVariable Long userId,@PathVariable Long eventId){
        return userService.cancelRegistration(userId,eventId);
    }

    @GetMapping("/profile")
    public ProfileResponse getProfile() {
        return eventService.getProfile();
    }

    @GetMapping("/admin/dashboard")
    public AdminDashboardResponse getAdminDashboard() {
        return userService.getAdminDashboard();
    }

    @GetMapping("/admin/volunteers")
    public List<User> getAllVolunteers() {
        return userService.getAllVolunteers();
    }

    @DeleteMapping("/admin/{id}")
    public String deleteUser(@PathVariable Long id){
        return userService.deleteUser(id);

    }

    @GetMapping("/admin/ngos")
    public List<User> getAllNGOs() {
        return userService.getAllNGOs();
    }

}
