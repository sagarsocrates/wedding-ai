# Feature: Create Wedding

## Goal

Allow a couple to create their wedding and begin the setup process.

This is the first screen shown to the user after opening the application.

The purpose of this feature is to create a Wedding record in the system and redirect the user to the Event Setup screen.

---

## User Story

As a couple,

I want to create my wedding,

So that I can begin configuring my wedding events, guests and invitations.

---

## Scope

This feature only creates the Wedding.

It does NOT include:

* Authentication
* Event creation
* Guest management
* Invitation generation
* AI features

---

## Success Flow

User opens application

↓

Enters Groom Name

↓

Enters Bride Name

↓

Slug is generated automatically

↓

User clicks Continue

↓

Wedding is created

↓

Navigate to Event Setup

---

## Acceptance Criteria

* Groom name is mandatory.
* Bride name is mandatory.
* Slug is generated automatically.
* Slug can be edited manually.
* Slug must be unique.
* Wedding is successfully persisted.
* User is redirected to the next setup step.
