package com.sagarsocrates.weddingai.event.service;

import java.util.List;
import java.util.UUID;

import org.springframework.stereotype.Service;

import com.sagarsocrates.weddingai.event.dto.CreateEventRequest;
import com.sagarsocrates.weddingai.event.dto.EventResponse;
import com.sagarsocrates.weddingai.event.dto.UpdateEventRequest;
import com.sagarsocrates.weddingai.event.entity.Event;
import com.sagarsocrates.weddingai.event.mapper.EventMapper;
import com.sagarsocrates.weddingai.event.repository.EventRepository;
import com.sagarsocrates.weddingai.wedding.entity.Wedding;
import com.sagarsocrates.weddingai.wedding.repository.WeddingRepository;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional
public class EventServiceImpl implements EventService {

    private final EventRepository eventRepository;

    private final WeddingRepository weddingRepository;

    private final EventMapper eventMapper;


    @Override
    public EventResponse createEvent(UUID weddingId,CreateEventRequest request) {

        Wedding wedding = weddingRepository.findById(weddingId)
                .orElseThrow(() ->
                        new RuntimeException("Wedding not found"));

        Event event = new Event();

        event.setWedding(wedding);

        event.setName(request.getName());

        event.setEventType(request.getEventType());

        event.setStartDateTime(request.getStartDateTime());

        event.setEndDateTime(request.getEndDateTime());

        event.setVenueName(request.getVenueName());

        event.setVenueAddress(request.getVenueAddress());

        event.setGoogleMapsUrl(request.getGoogleMapsUrl());

        event.setDescription(request.getDescription());

        event.setDressCode(request.getDressCode());

        event.setDisplayOrder(getNextDisplayOrder(weddingId));

        Event savedEvent = eventRepository.save(event);

        return eventMapper.toResponse(savedEvent);
    }

    @Override
    public EventResponse getEvent(UUID eventId) {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'getEvent'");
    }

    @Override
    public List<EventResponse> getEvents(UUID weddingId) {
        weddingRepository.findById(weddingId)
                .orElseThrow(() ->
                        new RuntimeException("Wedding not found"));

        return eventRepository.findByWeddingIdOrderByDisplayOrderAsc(weddingId)
                .stream()
                .map(eventMapper::toResponse)
                .toList();
    }

    @Override
    public EventResponse updateEvent(UUID weddingId, UUID eventId, UpdateEventRequest request) {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'updateEvent'");
    }

    @Override
    public void deleteEvent(UUID weddingId, UUID eventId) {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'deleteEvent'");
    }
    
    private Integer getNextDisplayOrder(UUID weddingId) {

        return eventRepository
                .findFirstByWeddingIdOrderByDisplayOrderDesc(weddingId)
                .map(event -> event.getDisplayOrder() + 1)
                .orElse(1);

    }
    
}
