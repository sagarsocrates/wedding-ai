package com.sagarsocrates.weddingai.wedding.repository;

import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;

import com.sagarsocrates.weddingai.wedding.entity.Wedding;

public interface WeddingRepository extends JpaRepository<Wedding, UUID> {

	boolean existsBySlug(String slug);
}