package com.sagarsocrates.weddingai.wedding.controller;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.util.UUID;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

import com.sagarsocrates.weddingai.wedding.dto.CreateWeddingResponse;
import com.sagarsocrates.weddingai.wedding.exception.WeddingExceptionHandler;
import com.sagarsocrates.weddingai.wedding.service.WeddingService;

@ExtendWith(MockitoExtension.class)
class WeddingControllerTest {

	@Mock
	private WeddingService weddingService;

	private MockMvc mockMvc;

	@BeforeEach
	void setUp() {
		mockMvc = MockMvcBuilders.standaloneSetup(new WeddingController(weddingService))
				.setControllerAdvice(new WeddingExceptionHandler())
				.build();
	}

	@Test
	void createWeddingReturnsCreatedWedding() throws Exception {
		when(weddingService.createWedding(any())).thenReturn(new CreateWeddingResponse(UUID.fromString("8d4f2b7a-0000-0000-0000-000000000000"), "Krithika", "Sagar", "sagar-krithika"));

		mockMvc.perform(post("/api/weddings")
				.contentType(MediaType.APPLICATION_JSON)
				.content("""
					{
					  "brideName": "Krithika",
					  "groomName": "Sagar",
					  "slug": "sagar-krithika"
					}
					"""))
				.andExpect(status().isCreated())
				.andExpect(jsonPath("$.id").value("8d4f2b7a-0000-0000-0000-000000000000"))
				.andExpect(jsonPath("$.brideName").value("Krithika"))
				.andExpect(jsonPath("$.groomName").value("Sagar"))
				.andExpect(jsonPath("$.slug").value("sagar-krithika"));
	}

	@Test
	void createWeddingRejectsInvalidRequest() throws Exception {
		mockMvc.perform(post("/api/weddings")
				.contentType(MediaType.APPLICATION_JSON)
				.content("""
					{
					  "brideName": "",
					  "groomName": "Sagar",
					  "slug": "INVALID"
					}
					"""))
				.andExpect(status().isBadRequest())
				.andExpect(jsonPath("$.message").value("Validation failed."));
	}
}
