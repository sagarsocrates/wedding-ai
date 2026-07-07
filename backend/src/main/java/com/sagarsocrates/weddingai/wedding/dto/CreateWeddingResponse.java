package com.sagarsocrates.weddingai.wedding.dto;

import java.util.UUID;

public record CreateWeddingResponse(
	UUID id,
	String brideName,
	String groomName,
	String slug
) {
}