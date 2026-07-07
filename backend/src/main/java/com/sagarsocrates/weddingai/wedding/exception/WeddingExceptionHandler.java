package com.sagarsocrates.weddingai.wedding.exception;

import java.util.LinkedHashMap;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import com.sagarsocrates.weddingai.wedding.dto.ApiErrorResponse;

@RestControllerAdvice
public class WeddingExceptionHandler {

	@ExceptionHandler(MethodArgumentNotValidException.class)
	public ResponseEntity<ApiErrorResponse> handleValidationException(MethodArgumentNotValidException exception) {
		Map<String, String> errors = new LinkedHashMap<>();
		for (FieldError fieldError : exception.getBindingResult().getFieldErrors()) {
			errors.put(fieldError.getField(), fieldError.getDefaultMessage());
		}

		return ResponseEntity.badRequest().body(new ApiErrorResponse("Validation failed.", errors));
	}

	@ExceptionHandler(DuplicateWeddingSlugException.class)
	public ResponseEntity<ApiErrorResponse> handleDuplicateSlug(DuplicateWeddingSlugException exception) {
		return ResponseEntity.status(HttpStatus.CONFLICT).body(new ApiErrorResponse("Wedding slug already exists.", Map.of("slug", exception.getMessage())));
	}

	@ExceptionHandler(Exception.class)
	public ResponseEntity<ApiErrorResponse> handleUnexpectedException(Exception exception) {
		return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(new ApiErrorResponse("Unexpected server error.", Map.of()));
	}
}