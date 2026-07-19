package com.maria.volunteerhub.service;

import com.maria.volunteerhub.dto.EventRegistrationRequest;
import com.maria.volunteerhub.dto.NgoDashboardResponse;
import com.maria.volunteerhub.dto.ProfileResponse;
import com.maria.volunteerhub.entity.Event;
import com.maria.volunteerhub.entity.User;
import com.maria.volunteerhub.enums.EventStatus;
import com.maria.volunteerhub.exception.EventNotFoundException;
import com.maria.volunteerhub.exception.UserNotFoundException;
import com.maria.volunteerhub.repository.EventRepository;
import com.maria.volunteerhub.repository.UserRepository;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class EventService {
    private EventRepository eventRepository;
    private UserRepository userRepository;

    public EventService(EventRepository eventRepository, UserRepository userRepository) {
        this.eventRepository = eventRepository;
        this.userRepository = userRepository;
    }

    public Event createEvent(Event event) {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        String email = authentication.getName();

        User ngo = userRepository.findByEmail(email)
                .orElseThrow(() -> new UserNotFoundException("NGO not found"));

        event.setNgo(ngo);

        event.setStatus(EventStatus.OPEN);

        return eventRepository.save(event);
    }

    public List<Event> getAllEvents() {
        List<Event> events = eventRepository.findAll();

//        for (Event event : events) {
//            System.out.println(event.getTitle() + " -> " + event.getVolunteers().size());
//        }

        return events;
    }

    public Event getEventById(Long id) {
        Optional<Event> existingEvent = eventRepository.findById(id);
        if (existingEvent.isEmpty()) {
            throw new EventNotFoundException("Event not found!");
        }
        Event event = existingEvent.get();
        return event;
    }

    public List<Event> getNgoEvents(Long ngoId){
        return eventRepository.findByNgoId(ngoId);
    }

    public String registerForEvent(EventRegistrationRequest request){
        Optional<User> existingUser = userRepository.findById(request.getUserId());
        Optional<Event> existingEvent = eventRepository.findById(request.getEventId());
        if(existingUser.isEmpty()){
            throw new UserNotFoundException("User not found");
        }

        if(existingEvent.isEmpty()){
            throw new EventNotFoundException("Event not found");
        }
        User user = existingUser.get();
        Event event = existingEvent.get();
        if (event.getVolunteers().size() >= event.getMaxVolunteers()) {
            throw new RuntimeException("Event is full");
        }
        if (user.getEvents().contains(event)) {
            throw new RuntimeException("You are already registered for this event.");
        }
        user.getEvents().add(event);
        userRepository.save(user);
        return "Registration Successful";
    }

    public Event updateEvent(Long id,Event event){

        Optional<Event> existingEvent = eventRepository.findById(id);

        if(existingEvent.isEmpty()){
            throw new EventNotFoundException("Event not found");
        }

        Event existing = existingEvent.get();
        existing.setTitle(event.getTitle());
        existing.setDescription(event.getDescription());
        existing.setDate(event.getDate());
        existing.setCity(event.getCity());
        existing.setLocation(event.getLocation());
        existing.setMaxVolunteers(event.getMaxVolunteers());
        existing.setRequiredSkills(event.getRequiredSkills());
        existing.setStatus(event.getStatus());

        return eventRepository.save(existing);
    }

    public String deleteEvent(Long id){
        Optional<Event> existingEvent = eventRepository.findById(id);
        if(existingEvent.isEmpty()) throw new EventNotFoundException("Event not found");
        Event event = existingEvent.get();
        for(User user : event.getVolunteers()){
            userRepository.save(user);
            user.getEvents().remove(event);
        }
        eventRepository.delete(event);
        return "Event deleted successfully";
    }

    public NgoDashboardResponse getNgoDashboard() {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        String email = authentication.getName();

        User ngo = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new UserNotFoundException("NGO not found"));

        Long ngoId = ngo.getId();

        long totalEvents = eventRepository.countByNgoId(ngoId);

        long openEvents = eventRepository.countByNgoIdAndStatus(
                ngoId,
                EventStatus.OPEN
        );

        List<Event> events = eventRepository.findByNgoId(ngoId);

        int totalVolunteers = 0;

        for (Event event : events) {
            totalVolunteers += event.getCurrentVolunteers();
        }

        NgoDashboardResponse dashboard = new NgoDashboardResponse();

        dashboard.setNgoName(ngo.getName());
        dashboard.setTotalEvents((int) totalEvents);
        dashboard.setOpenEvents((int) openEvents);
        dashboard.setClosedEvents((int)(totalEvents - openEvents));
        dashboard.setTotalVolunteers(totalVolunteers);
        dashboard.setRecentEvents(events);

        return dashboard;
    }

    public ProfileResponse getProfile() {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new UserNotFoundException("User not found"));

        ProfileResponse profile = new ProfileResponse();

        profile.setId(user.getId());
        profile.setName(user.getName());
        profile.setEmail(user.getEmail());
        profile.setPhone(user.getPhone());
        profile.setCity(user.getCity());
        profile.setRole(user.getRole().name());

        int totalEvents = 0;
        int totalVolunteers = 0;

        if (user.getRole().name().equals("NGO")) {

            List<Event> events = eventRepository.findByNgoId(user.getId());

            totalEvents = events.size();

            for (Event event : events) {
                totalVolunteers += event.getCurrentVolunteers();
            }
        }else {

            totalEvents = user.getEvents().size();

            // calculate volunteer hours later.
            totalVolunteers = 0;
        }

        profile.setTotalEvents(totalEvents);
        profile.setTotalVolunteers(totalVolunteers);

        return profile;
    }

}
