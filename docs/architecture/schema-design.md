# AI Wedding Platform - Database Schema Design

**Version:** 0.2
**Status:** Draft
**Last Updated:** July 2026

---

# 1. Vision

The AI Wedding Platform enables couples to create a personalized digital wedding experience.

The platform should support:

* Multiple wedding events
* Personalized AI-generated invitations
* Guest management
* Event-specific information
* Dress codes
* Bride/Groom side colour themes
* RSVP management
* AI Concierge (Future)
* Personalized invitation images (Future)

---

# 2. Core Domain Model

```
User
 │
 ▼
Wedding
 ├──────────────┐
 │              │
 ▼              ▼
Events       Guests
 │              │
 │              ▼
 │        Invitations
 │              │
 │              ▼
 │            RSVP
 │
 ▼
Color Themes
```

---

# 3. User

Represents the owner of one or more weddings.

| Field     | Type      | Notes       |
| --------- | --------- | ----------- |
| id        | UUID      | Primary Key |
| name      | String    |             |
| email     | String    | Unique      |
| createdAt | Timestamp |             |
| updatedAt | Timestamp |             |

---

# 4. Wedding

Represents one wedding.

A wedding owns:

* Events
* Guests
* Invitations

## Fields

| Field     | Type      | Notes                                |
| --------- | --------- | ------------------------------------ |
| id        | UUID      | Primary Key                          |
| userId    | UUID      | FK → User                            |
| brideName | String    |                                      |
| groomName | String    |                                      |
| slug      | String    | Public URL (example: sagar-krithika) |
| createdAt | Timestamp |                                      |
| updatedAt | Timestamp |                                      |

---

# 5. Event

Represents a ceremony or function.

Examples

* Register Marriage
* Haldi
* Mehendi
* Reception
* Wedding Ceremony

## Fields

| Field         | Type      | Notes            |
| ------------- | --------- | ---------------- |
| id            | UUID      | Primary Key      |
| weddingId     | UUID      | FK               |
| name          | String    | Reception        |
| eventType     | EventType |                  |
| startDateTime | Timestamp |                  |
| endDateTime   | Timestamp |                  |
| venueName     | String    |                  |
| venueAddress  | String    |                  |
| googleMapsUrl | String    |                  |
| description   | Text      | Optional         |
| dressCode     | String    | Optional         |
| displayOrder  | Integer   | Display sequence |
| createdAt     | Timestamp |                  |
| updatedAt     | Timestamp |                  |

---

# 6. EventColorTheme

Stores colour recommendations for each side for an event.

Each event can have multiple colour themes.

Examples

| Event     | Side  |
| --------- | ----- |
| Reception | Groom |
| Reception | Bride |
| Haldi     | Groom |
| Haldi     | Bride |

## Fields

| Field          | Type      | Notes            |
| -------------- | --------- | ---------------- |
| id             | UUID      | Primary Key      |
| eventId        | UUID      | FK               |
| guestSide      | GuestSide | Bride/Groom/Both |
| primaryColor   | String    |                  |
| secondaryColor | String    | Optional         |
| accentColor    | String    | Optional         |
| recommendation | Text      | Optional notes   |

Example

Reception

Bride Side

* Wine
* Rose Gold

Reception

Groom Side

* Black
* Charcoal

---

# 7. Guest

Represents one invited guest.

## Fields

| Field             | Type              | Notes                  |
| ----------------- | ----------------- | ---------------------- |
| id                | UUID              | Primary Key            |
| weddingId         | UUID              | FK                     |
| firstName         | String            |                        |
| lastName          | String            | Optional               |
| nickname          | String            | Optional               |
| phone             | String            |                        |
| email             | String            | Optional               |
| relationship      | GuestRelationship |                        |
| category          | GuestCategory     |                        |
| side              | GuestSide         | Bride/Groom/Both       |
| preferredLanguage | String            | en, kn, hi             |
| notes             | Text              | Used by AI             |
| invitationToken   | UUID              | Public invitation link |
| createdAt         | Timestamp         |                        |
| updatedAt         | Timestamp         |                        |

---

# 8. Invitation

Represents one generated invitation for one guest.

## Fields

| Field         | Type             | Notes        |
| ------------- | ---------------- | ------------ |
| id            | UUID             | Primary Key  |
| guestId       | UUID             | FK           |
| title         | String           |              |
| message       | Text             | AI Generated |
| language      | String           |              |
| templateName  | String           |              |
| version       | Integer          |              |
| generatedByAI | Boolean          |              |
| status        | InvitationStatus |              |
| createdAt     | Timestamp        |              |
| updatedAt     | Timestamp        |              |

---

# 9. InvitationEvent

Determines which events appear on an invitation.

Example

Friend

* Reception
* Wedding

Family

* Register Marriage
* Haldi
* Reception
* Wedding

## Fields

| Field        | Type    | Notes |
| ------------ | ------- | ----- |
| invitationId | UUID    | FK    |
| eventId      | UUID    | FK    |
| displayOrder | Integer |       |

Composite Primary Key

```
(invitationId, eventId)
```

---

# 10. RSVP

Stores RSVP responses.

## Fields

| Field        | Type       | Notes       |
| ------------ | ---------- | ----------- |
| id           | UUID       | Primary Key |
| invitationId | UUID       | FK          |
| status       | RSVPStatus |             |
| guestCount   | Integer    |             |
| message      | Text       | Optional    |
| respondedAt  | Timestamp  |             |

---

# 11. Enumerations

## EventType

```
REGISTER_MARRIAGE

HALDI

MEHENDI

SANGEET

RECEPTION

WEDDING

OTHER
```

---

## GuestRelationship

```
FRIEND

COUSIN

BROTHER

SISTER

UNCLE

AUNT

MANAGER

COLLEAGUE

TEACHER

NEIGHBOUR

OTHER
```

---

## GuestCategory

```
FAMILY

RELATIVES

FRIENDS

OFFICE

VIP

VENDOR

OTHER
```

---

## GuestSide

```
GROOM

BRIDE

BOTH
```

---

## InvitationStatus

```
DRAFT

GENERATED

REVIEWED

SENT

RSVP_RECEIVED
```

---

## RSVPStatus

```
PENDING

YES

NO

MAYBE
```

---

# 12. Relationships

```
User
 └── 1:N Wedding

Wedding
 ├── 1:N Event
 ├── 1:N Guest

Event
 └── 1:N EventColorTheme

Guest
 └── 1:1 Invitation

Invitation
 ├── 1:N InvitationEvent
 └── 1:1 RSVP

InvitationEvent
 └── N:1 Event
```

---

# 13. Future Features

These are intentionally excluded from Version 1.

## AI Concierge

* Wedding FAQ
* Parking information
* Hotels
* Maps
* Dress suggestions

---

## Invitation Images

* AI Generated Images
* AI Generated Videos
* Personalized Cover Images

---

## Shopping

* Outfit Suggestions
* Colour Matching
* Accessories

---

## Analytics

* Invitation Views
* RSVP Statistics
* Reminder Tracking

---

## Vendor Management

* Photographer
* Decorator
* Catering
* Makeup
* Music

---

## Memory / RAG

* Couple Story
* Wedding Timeline
* FAQs
* Family Notes
* Previous AI Conversations

---

# 14. Design Principles

* UUIDs for all primary keys.
* Java enums persisted as strings.
* One invitation per guest.
* Events belong to a wedding.
* Colour themes belong to events.
* Guests belong to one side (Bride/Groom/Both).
* Invitation decides which events are displayed.
* Guests never authenticate.
* Public invitation pages use invitation tokens.
* AI remains an independent service.
* Database is designed to evolve without breaking existing invitations.
