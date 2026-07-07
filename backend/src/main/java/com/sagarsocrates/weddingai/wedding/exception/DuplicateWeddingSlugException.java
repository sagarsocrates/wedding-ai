package com.sagarsocrates.weddingai.wedding.exception;

public class DuplicateWeddingSlugException extends RuntimeException {

	public DuplicateWeddingSlugException(String slug) {
		super("Wedding slug already exists: " + slug);
	}
}