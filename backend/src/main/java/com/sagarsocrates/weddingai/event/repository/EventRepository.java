package com.sagarsocrates.weddingai.event.repository;

import java.util.List;
import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;

import com.sagarsocrates.weddingai.event.entity.Event;

public interface EventRepository extends JpaRepository<Event, UUID> {

    List<Event> findByWeddingIdOrderByDisplayOrderAsc(UUID weddingId);

}