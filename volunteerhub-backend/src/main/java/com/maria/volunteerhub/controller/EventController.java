package com.maria.volunteerhub.controller;

import com.maria.volunteerhub.dto.EventRegistrationRequest;
import com.maria.volunteerhub.dto.NgoDashboardResponse;
import com.maria.volunteerhub.dto.ProfileResponse;
import com.maria.volunteerhub.entity.Event;
import com.maria.volunteerhub.exception.EventNotFoundException;
import com.maria.volunteerhub.service.EventService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import javax.swing.text.html.Option;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/events")
public class EventController {

    private final EventService eventService;

    public EventController(EventService eventService){
        this.eventService = eventService;
    }

    @PostMapping
    public Event createEvent(@Valid @RequestBody Event event){
        return eventService.createEvent(event);
    }

    @GetMapping
    public List<Event> getAllEvents(){
        return eventService.getAllEvents();
    }

    @GetMapping("/{id}")
    public Event getEventByID(@PathVariable Long id){
        return eventService.getEventById(id);
    }

    @GetMapping("/ngo/{ngoId}")
    public List<Event> getNgoEvents(@PathVariable Long ngoId){
        return eventService.getNgoEvents(ngoId);
    }

    @PostMapping("/register")
    public String registerForEvent(@RequestBody EventRegistrationRequest request){
        return eventService.registerForEvent(request);
    }

    @PutMapping("/{id}")
    public Event updateEvent(@PathVariable Long id, @RequestBody Event event) {
        return eventService.updateEvent(id, event);
    }

    @DeleteMapping("/{id}")
    public String deleteEvent(@PathVariable Long id){
        return eventService.deleteEvent(id);
    }

    @GetMapping("/ngo/dashboard")
    public NgoDashboardResponse getNgoDashboard() {
        return eventService.getNgoDashboard();
    }

}
