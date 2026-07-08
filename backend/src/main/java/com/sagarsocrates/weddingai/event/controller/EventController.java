package com.sagarsocrates.weddingai.event.controller;

import java.util.List;
import java.util.UUID;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import com.sagarsocrates.weddingai.event.dto.CreateEventRequest;
import com.sagarsocrates.weddingai.event.dto.EventResponse;
import com.sagarsocrates.weddingai.event.dto.UpdateEventRequest;
import com.sagarsocrates.weddingai.event.service.EventService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/weddings/{weddingId}/events")
public class EventController {

    private final EventService eventService;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public EventResponse createEvent(
            @PathVariable UUID weddingId,
            @Valid @RequestBody CreateEventRequest request) {

        return eventService.createEvent(weddingId, request);
    }

    @GetMapping
    public List<EventResponse> getEvents(
            @PathVariable UUID weddingId) {

        return eventService.getEvents(weddingId);
    }

    @GetMapping("/{eventId}")
    public EventResponse getEvent(
            @PathVariable UUID weddingId,
            @PathVariable UUID eventId) {

        return null; // eventService.getEvent(weddingId, eventId);
    }

    @PutMapping("/{eventId}")
    public EventResponse updateEvent(
            @PathVariable UUID weddingId,
            @PathVariable UUID eventId,
            @Valid @RequestBody UpdateEventRequest request) {

        return eventService.updateEvent(weddingId, eventId, request);
    }

    @DeleteMapping("/{eventId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteEvent(
            @PathVariable UUID weddingId,
            @PathVariable UUID eventId) {

        eventService.deleteEvent(weddingId, eventId);
    }
}