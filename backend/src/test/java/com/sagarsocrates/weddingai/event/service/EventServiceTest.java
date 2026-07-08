package com.sagarsocrates.weddingai.event.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.when;

import java.time.Instant;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.Spy;
import org.mockito.junit.jupiter.MockitoExtension;

import com.sagarsocrates.weddingai.common.enums.EventType;
import com.sagarsocrates.weddingai.event.entity.Event;
import com.sagarsocrates.weddingai.event.mapper.EventMapper;
import com.sagarsocrates.weddingai.event.repository.EventRepository;
import com.sagarsocrates.weddingai.wedding.entity.Wedding;
import com.sagarsocrates.weddingai.wedding.repository.WeddingRepository;

@ExtendWith(MockitoExtension.class)
class EventServiceTest {

    @Mock
    private EventRepository eventRepository;

    @Mock
    private WeddingRepository weddingRepository;

    @Spy
    private EventMapper eventMapper;

    @InjectMocks
    private EventServiceImpl eventService;

    @Test
    void getEventsReturnsWeddingEventsInDisplayOrder() {
        UUID weddingId = UUID.fromString("8d4f2b7a-0000-0000-0000-000000000000");
        Wedding wedding = new Wedding();
        wedding.setId(weddingId);

        Event haldi = event(
                UUID.fromString("11111111-1111-1111-1111-111111111111"),
                wedding,
                "Haldi",
                EventType.HALDI,
                1);
        Event reception = event(
                UUID.fromString("22222222-2222-2222-2222-222222222222"),
                wedding,
                "Reception",
                EventType.RECEPTION,
                2);

        when(weddingRepository.findById(weddingId)).thenReturn(Optional.of(wedding));
        when(eventRepository.findByWeddingIdOrderByDisplayOrderAsc(weddingId))
                .thenReturn(List.of(haldi, reception));

        var response = eventService.getEvents(weddingId);

        assertThat(response).hasSize(2);
        assertThat(response.get(0).getName()).isEqualTo("Haldi");
        assertThat(response.get(0).getDisplayOrder()).isEqualTo(1);
        assertThat(response.get(1).getName()).isEqualTo("Reception");
        assertThat(response.get(1).getDisplayOrder()).isEqualTo(2);
    }

    private Event event(UUID id, Wedding wedding, String name, EventType eventType, Integer displayOrder) {
        Event event = new Event();
        event.setId(id);
        event.setWedding(wedding);
        event.setName(name);
        event.setEventType(eventType);
        event.setStartDateTime(Instant.parse("2026-12-01T10:00:00Z"));
        event.setVenueName(name + " Venue");
        event.setDisplayOrder(displayOrder);
        return event;
    }
}
