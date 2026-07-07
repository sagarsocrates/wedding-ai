package com.sagarsocrates.weddingai.event.dto;

import java.time.Instant;
import java.util.UUID;

import com.sagarsocrates.weddingai.common.enums.EventType;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class EventSummaryResponse {

    private UUID id;

    private String name;

    private EventType eventType;

    private Instant startDateTime;

    private String venueName;

    private Integer displayOrder;

}