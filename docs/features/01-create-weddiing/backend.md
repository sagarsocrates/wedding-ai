# Backend Specification

## Feature

Create Wedding

---

## Responsibilities

* Validate request.
* Validate unique slug.
* Persist Wedding.
* Return created Wedding.
* Return validation errors if request is invalid.

---

## Endpoint

POST

/api/weddings

---

## Request DTO

CreateWeddingRequest

Fields

* brideName
* groomName
* slug

---

## Response DTO

CreateWeddingResponse

Fields

* id
* brideName
* groomName
* slug

---

## Validation Rules

Bride Name

* Required
* Max Length: 100

Groom Name

* Required
* Max Length: 100

Slug

* Required
* Lowercase only
* Max Length: 100
* Must be unique

---

## Service

WeddingService

Responsibilities

* Check slug uniqueness.
* Save Wedding.
* Return response DTO.

---

## Repository

WeddingRepository

Methods

* existsBySlug(String slug)
* save(Wedding wedding)

---

## Error Responses

400 Bad Request

Validation failed.

409 Conflict

Slug already exists.

500 Internal Server Error

Unexpected server error.
