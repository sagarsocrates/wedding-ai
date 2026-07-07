package com.sagarsocrates.weddingai.wedding.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.sagarsocrates.weddingai.wedding.dto.CreateWeddingRequest;
import com.sagarsocrates.weddingai.wedding.dto.CreateWeddingResponse;
import com.sagarsocrates.weddingai.wedding.service.WeddingService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@Validated
@CrossOrigin(origins = {"http://localhost:3000", "http://127.0.0.1:3000"})
@RequiredArgsConstructor
@RequestMapping("/api/weddings")
public class WeddingController {

	private final WeddingService weddingService;

	@PostMapping
	public ResponseEntity<CreateWeddingResponse> createWedding(@Valid @RequestBody CreateWeddingRequest request) {
		CreateWeddingResponse response = weddingService.createWedding(request);
		return ResponseEntity.status(HttpStatus.CREATED).body(response);
	}
}