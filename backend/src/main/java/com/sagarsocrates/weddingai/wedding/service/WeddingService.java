package com.sagarsocrates.weddingai.wedding.service;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.sagarsocrates.weddingai.wedding.dto.CreateWeddingRequest;
import com.sagarsocrates.weddingai.wedding.dto.CreateWeddingResponse;
import com.sagarsocrates.weddingai.wedding.entity.Wedding;
import com.sagarsocrates.weddingai.wedding.exception.DuplicateWeddingSlugException;
import com.sagarsocrates.weddingai.wedding.repository.WeddingRepository;
import com.sagarsocrates.weddingai.user.entity.User;
import com.sagarsocrates.weddingai.user.repository.UserRepository;

import java.util.Optional;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class WeddingService {

	private static final String DEFAULT_USER_EMAIL = "default@wedding-ai.local";
	private static final String DEFAULT_USER_NAME = "Wedding AI";

	private final WeddingRepository weddingRepository;
	private final UserRepository userRepository;

	@Transactional
	public CreateWeddingResponse createWedding(CreateWeddingRequest request) {
		if (weddingRepository.existsBySlug(request.slug())) {
			throw new DuplicateWeddingSlugException(request.slug());
		}

		User owner = resolveDefaultUser();

		Wedding wedding = new Wedding();
		wedding.setUser(owner);
		wedding.setBrideName(request.brideName());
		wedding.setGroomName(request.groomName());
		wedding.setSlug(request.slug());

		try {
			Wedding savedWedding = weddingRepository.save(wedding);
			return new CreateWeddingResponse(savedWedding.getId(), savedWedding.getBrideName(), savedWedding.getGroomName(), savedWedding.getSlug());
		} catch (DataIntegrityViolationException exception) {
			throw new DuplicateWeddingSlugException(request.slug());
		}
	}

	private User resolveDefaultUser() {
		Optional<User> existingUser = userRepository.findByEmail(DEFAULT_USER_EMAIL);
		if (existingUser.isPresent()) {
			return existingUser.get();
		}

		User user = new User();
		user.setName(DEFAULT_USER_NAME);
		user.setEmail(DEFAULT_USER_EMAIL);

		try {
			return userRepository.save(user);
		} catch (DataIntegrityViolationException exception) {
			return userRepository.findByEmail(DEFAULT_USER_EMAIL).orElseThrow(() -> exception);
		}
	}
}