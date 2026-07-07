package com.sagarsocrates.weddingai.event.mapper;

import org.springframework.stereotype.Component;

import com.sagarsocrates.weddingai.event.dto.EventResponse;
import com.sagarsocrates.weddingai.event.entity.Event;

@Component
public class EventMapper {

    public EventResponse toResponse(Event event) {

        return EventResponse.builder()
                .id(event.getId())
                .name(event.getName())
                .eventType(event.getEventType())
                .startDateTime(event.getStartDateTime())
                .endDateTime(event.getEndDateTime())
                .venueName(event.getVenueName())
                .venueAddress(event.getVenueAddress())
                .googleMapsUrl(event.getGoogleMapsUrl())
                .description(event.getDescription())
                .dressCode(event.getDressCode())
                .displayOrder(event.getDisplayOrder())
                .build();
    }

}