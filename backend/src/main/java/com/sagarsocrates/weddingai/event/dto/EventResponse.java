package com.sagarsocrates.weddingai.event.dto;

import java.time.Instant;
import java.util.UUID;

import com.sagarsocrates.weddingai.common.enums.EventType;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class EventResponse {

    private UUID id;

    private String name;

    private EventType eventType;

    private Instant startDateTime;

    private Instant endDateTime;

    private String venueName;

    private String venueAddress;

    private String googleMapsUrl;

    private String description;

    private String dressCode;

    private Integer displayOrder;

}