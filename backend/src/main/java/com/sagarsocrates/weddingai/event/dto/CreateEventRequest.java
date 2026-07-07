package com.sagarsocrates.weddingai.event.dto;

import java.time.Instant;

import com.sagarsocrates.weddingai.common.enums.EventType;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CreateEventRequest {

    @NotBlank
    private String name;

    @NotNull
    private EventType eventType;

    @NotNull
    private Instant startDateTime;

    private Instant endDateTime;

    @NotBlank
    private String venueName;

    private String venueAddress;

    private String googleMapsUrl;

    private String description;

    private String dressCode;

}