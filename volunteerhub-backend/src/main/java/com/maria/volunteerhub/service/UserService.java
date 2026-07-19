package com.maria.volunteerhub.service;

import com.maria.volunteerhub.dto.AdminDashboardResponse;
import com.maria.volunteerhub.dto.LoginRequest;
import com.maria.volunteerhub.dto.LoginResponse;
import com.maria.volunteerhub.entity.Event;
import com.maria.volunteerhub.entity.User;
import com.maria.volunteerhub.enums.EventStatus;
import com.maria.volunteerhub.enums.Role;
import com.maria.volunteerhub.exception.EmailAlreadyExistsException;
import com.maria.volunteerhub.exception.EventNotFoundException;
import com.maria.volunteerhub.exception.InvalidPasswordException;
import com.maria.volunteerhub.exception.UserNotFoundException;
import com.maria.volunteerhub.repository.EventRepository;
import com.maria.volunteerhub.repository.UserRepository;
import com.maria.volunteerhub.security.JwtUtil;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.Set;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final EventRepository eventRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    public UserService(UserRepository userRepository,EventRepository eventRepository,PasswordEncoder passwordEncoder,JwtUtil jwtUtil) {
        this.userRepository = userRepository;
        this.eventRepository = eventRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil = jwtUtil;
    }

    public User registerUser(User user) {
        if (userRepository.findByEmail(user.getEmail()).isPresent()) {
            throw new EmailAlreadyExistsException("Email already exists!");
        }
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        return userRepository.save(user);
    }

    public LoginResponse loginUser(LoginRequest loginRequest) {
//        System.out.println("================================");
//        System.out.println("Email received: " + loginRequest.getEmail());
//        System.out.println("Password received: " + loginRequest.getPassword());

        Optional<User> existingUser = userRepository.findByEmail(loginRequest.getEmail());

//        System.out.println("User found? " + existingUser.isPresent());

        if (existingUser.isEmpty()) {
            throw new UserNotFoundException("User Not Found");
        }

        User user = existingUser.get();

//        System.out.println("Password in DB: " + user.getPassword());

        if (!passwordEncoder.matches(loginRequest.getPassword(),user.getPassword())){

//            System.out.println("Password does NOT match");

            throw new InvalidPasswordException("Password incorrect");
        }


//        System.out.println("Password matched!");

        return new LoginResponse(
                user.getId(),
                user.getName(),
                user.getRole().name(),
                jwtUtil.generateToken(user.getEmail())
        );
    }

    public Set<Event> getRegisteredEvents(Long id) {
        Optional<User> existingUser = userRepository.findById(id);
        if(existingUser.isEmpty()){
            throw new UserNotFoundException("User not found");
        }
        User user = existingUser.get();
        return user.getEvents();
    }


    public String cancelRegistration(Long userId, Long eventId) {
        Optional<User> existingUser = userRepository.findById(userId);
        Optional<Event> existingEvent = eventRepository.findById(eventId);
        if(existingUser.isEmpty()){
            throw new UserNotFoundException("User not found");
        }
        if(existingEvent.isEmpty()){
            throw new EventNotFoundException("Event not found");
        }
        User user = existingUser.get();
        Event event = existingEvent.get();
        if (!user.getEvents().contains(event)) {
            throw new RuntimeException("User is not registered for this event");
        }
        user.getEvents().remove(event);
        userRepository.save(user);
        return "Registration cancelled successfully";
    }

    public AdminDashboardResponse getAdminDashboard() {
        long totalUsers = userRepository.countByRole(Role.VOLUNTEER);
        long totalNGOs = userRepository.countByRole(Role.NGO);
        long totalEvents = eventRepository.count();
        long openEvents = eventRepository.countByStatus(EventStatus.OPEN);
        long closedEvents = totalEvents - openEvents;

        return new AdminDashboardResponse(
                (int) totalUsers,
                (int) totalNGOs,
                (int) totalEvents,
                (int) openEvents,
                (int) closedEvents
        );
    }

    public List<User> getAllVolunteers() {
        return userRepository.findByRole(Role.VOLUNTEER);
    }

    public String deleteUser(Long id){

        User user = userRepository.findById(id)
                .orElseThrow(() ->
                        new UserNotFoundException("User not found"));
        if (user.getRole() == Role.ADMIN) {
            throw new RuntimeException("Cannot delete admin.");
        }
        userRepository.delete(user);

        return "User deleted successfully";

    }

    public List<User> getAllNGOs() {
        return userRepository.findByRole(Role.NGO);
    }

}