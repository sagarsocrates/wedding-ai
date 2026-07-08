package com.sagarsocrates.weddingai.event.controller;

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

import com.sagarsocrates.weddingai.common.enums.EventType;
import com.sagarsocrates.weddingai.event.dto.EventResponse;
import com.sagarsocrates.weddingai.event.service.EventService;

@ExtendWith(MockitoExtension.class)
class EventControllerTest {

    @Mock
    private EventService eventService;

    private MockMvc mockMvc;

    @BeforeEach
    void setUp() {
        mockMvc = MockMvcBuilders.standaloneSetup(new EventController(eventService)).build();
    }

    @Test
    void getEventsReturnsWeddingEvents() throws Exception {
        UUID weddingId = UUID.fromString("8d4f2b7a-0000-0000-0000-000000000000");
        UUID eventId = UUID.fromString("11111111-1111-1111-1111-111111111111");

        when(eventService.getEvents(weddingId)).thenReturn(List.of(EventResponse.builder()
                .id(eventId)
                .name("Haldi")
                .eventType(EventType.HALDI)
                .startDateTime(Instant.parse("2026-12-01T10:00:00Z"))
                .venueName("Garden Venue")
                .venueAddress("Bangalore")
                .googleMapsUrl("https://maps.google.com/example")
                .description("Morning ceremony")
                .dressCode("Yellow")
                .displayOrder(1)
                .build()));

        mockMvc.perform(get("/api/weddings/{weddingId}/events", weddingId))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].id").value(eventId.toString()))
                .andExpect(jsonPath("$[0].name").value("Haldi"))
                .andExpect(jsonPath("$[0].eventType").value("HALDI"))
                .andExpect(jsonPath("$[0].venueName").value("Garden Venue"))
                .andExpect(jsonPath("$[0].displayOrder").value(1));
    }
}
