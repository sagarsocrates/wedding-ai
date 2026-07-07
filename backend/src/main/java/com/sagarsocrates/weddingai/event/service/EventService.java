package com.sagarsocrates.weddingai.event.service;
import java.util.List;
import java.util.UUID;

import com.sagarsocrates.weddingai.event.dto.CreateEventRequest;
import com.sagarsocrates.weddingai.event.dto.EventResponse;
import com.sagarsocrates.weddingai.event.dto.UpdateEventRequest;



public interface EventService {

    EventResponse createEvent(UUID weddingId, CreateEventRequest request);
    
    EventResponse getEvent(UUID eventId);

    List<EventResponse> getEvents(UUID weddingId);

    EventResponse updateEvent(UUID weddingId, UUID eventId, UpdateEventRequest request);

    void deleteEvent(UUID weddingId, UUID eventId);

    
}
