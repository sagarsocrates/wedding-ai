package com.sagarsocrates.weddingai.wedding.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.Mockito.when;

import java.util.UUID;
import java.util.Optional;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import com.sagarsocrates.weddingai.wedding.dto.CreateWeddingRequest;
import com.sagarsocrates.weddingai.wedding.entity.Wedding;
import com.sagarsocrates.weddingai.wedding.exception.DuplicateWeddingSlugException;
import com.sagarsocrates.weddingai.wedding.repository.WeddingRepository;
import com.sagarsocrates.weddingai.user.entity.User;
import com.sagarsocrates.weddingai.user.repository.UserRepository;

@ExtendWith(MockitoExtension.class)
class WeddingServiceTest {

	@Mock
	private WeddingRepository weddingRepository;

	@Mock
	private UserRepository userRepository;

	@InjectMocks
	private WeddingService weddingService;

	@Test
	void createWeddingSavesWedding() {
		CreateWeddingRequest request = new CreateWeddingRequest("Krithika", "Sagar", "sagar-krithika");
		User owner = new User();
		owner.setId(UUID.fromString("11111111-1111-1111-1111-111111111111"));
		owner.setName("Wedding AI");
		owner.setEmail("default@wedding-ai.local");

		Wedding wedding = new Wedding();
		wedding.setId(UUID.fromString("8d4f2b7a-0000-0000-0000-000000000000"));
		wedding.setUser(owner);
		wedding.setBrideName("Krithika");
		wedding.setGroomName("Sagar");
		wedding.setSlug("sagar-krithika");

		when(weddingRepository.existsBySlug("sagar-krithika")).thenReturn(false);
		when(userRepository.findByEmail("default@wedding-ai.local")).thenReturn(Optional.of(owner));
		when(weddingRepository.save(org.mockito.ArgumentMatchers.any())).thenReturn(wedding);

		var response = weddingService.createWedding(request);

		assertThat(response.slug()).isEqualTo("sagar-krithika");
		assertThat(response.groomName()).isEqualTo("Sagar");
		assertThat(response.brideName()).isEqualTo("Krithika");
	}

	@Test
	void createWeddingRejectsDuplicateSlug() {
		CreateWeddingRequest request = new CreateWeddingRequest("Krithika", "Sagar", "sagar-krithika");
		when(weddingRepository.existsBySlug("sagar-krithika")).thenReturn(true);

		assertThrows(DuplicateWeddingSlugException.class, () -> weddingService.createWedding(request));
	}
}