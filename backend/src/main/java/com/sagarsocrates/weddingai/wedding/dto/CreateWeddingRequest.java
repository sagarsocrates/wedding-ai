package com.sagarsocrates.weddingai.wedding.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record CreateWeddingRequest(

	@NotBlank(message = "Bride name is required.")
	@Size(max = 100, message = "Bride name must be 100 characters or fewer.")
	String brideName,

	@NotBlank(message = "Groom name is required.")
	@Size(max = 100, message = "Groom name must be 100 characters or fewer.")
	String groomName,

	@NotBlank(message = "Slug is required.")
	@Size(max = 100, message = "Slug must be 100 characters or fewer.")
	@Pattern(regexp = "^[a-z0-9]+(?:-[a-z0-9]+)*$", message = "Slug must contain only lowercase letters, numbers, and hyphens.")
	String slug
) {
}