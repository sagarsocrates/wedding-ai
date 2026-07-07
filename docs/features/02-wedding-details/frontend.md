# Frontend Specification

## Route

/wedding/:slug

---

# Page Title

Wedding Details

---

## Subtitle

Manage your wedding details, events, guests, invitations, and settings from one place.

---

# Page Layout

The page is divided into two sections:

- Wedding Summary
- Wedding Management

---

# Section 1 — Wedding Summary

Display a summary card containing the wedding information.

---

## Groom Name

Type

Read-only Text

Display the groom's name.

---

## Bride Name

Type

Read-only Text

Display the bride's name.

---

## Wedding Slug

Type

Read-only Text

Example

```
sagar-krithika
```

---

## Created Date

Type

Read-only Text

Display the wedding creation date.

---

## Last Updated

Type

Read-only Text

Display the last modified timestamp.

---

## Edit Wedding Button

Secondary Button

Text

Edit Wedding

Opens a modal or navigates to the wedding edit page.

---

# Section 2 — Wedding Management

Display management cards for each feature.

Cards should be responsive.

Desktop

- 2–3 columns

Tablet

- 2 columns

Mobile

- 1 column

---

# Management Card — Events

Title

Events

Description

Create and manage all wedding events.

Icon

Calendar

Display

- Total Events

Primary Action

Manage Events

Navigate to

```
/wedding/:slug/events
```

---

# Management Card — Guest Groups

Title

Guest Groups

Description

Organize guests into groups.

Icon

Layers

Display

- Total Groups

Primary Action

Manage Groups

Navigate to

```
/wedding/:slug/guest-groups
```

---

# Management Card — Guests

Title

Guests

Description

Manage your guest list.

Icon

Users

Display

- Total Guests

Primary Action

Manage Guests

Navigate to

```
/wedding/:slug/guests
```

---

# Management Card — Invitations

Title

Invitations

Description

Generate and manage invitations.

Icon

Mail

Display

- Invitations Generated

Primary Action

Manage Invitations

Navigate to

```
/wedding/:slug/invitations
```

---

# Management Card — RSVP

Title

RSVP

Description

Track guest responses.

Icon

Clipboard Check

Display

- Accepted
- Pending
- Declined

Primary Action

View RSVP

Navigate to

```
/wedding/:slug/rsvp
```

---

# Management Card — Gallery

Title

Gallery

Description

Upload and organize wedding photos.

Icon

Images

Display

- Photos Uploaded

Primary Action

Manage Gallery

Navigate to

```
/wedding/:slug/gallery
```

---

# Management Card — Website

Title

Wedding Website

Description

Customize your public wedding page.

Icon

Globe

Display

- Website Status

Primary Action

Manage Website

Navigate to

```
/wedding/:slug/website
```

---

# Management Card — Settings

Title

Settings

Description

Configure wedding preferences and privacy.

Icon

Settings

Primary Action

Open Settings

Navigate to

```
/wedding/:slug/settings
```

---

# Behaviour

On page load

- Fetch wedding details.
- Fetch dashboard statistics.
- Populate management cards with counts.

Management cards navigate to their respective modules.

---

# Empty States

If no events exist

Display

```
No events added yet.
```

Show a shortcut button

```
Create First Event
```

---

If no guests exist

Display

```
No guests added yet.
```

Show a shortcut button

```
Add Guests
```

---

If no invitations exist

Display

```
No invitations generated yet.
```

Show a shortcut button

```
Generate Invitations
```

---

# Loading State

Display skeleton loaders for

- Wedding Summary
- Dashboard Cards

Disable navigation until data is loaded.

---

# Error State

Display an error banner if the wedding cannot be loaded.

Provide a Retry button.

---

# Success

Display the Wedding Details dashboard with the latest information.

All dashboard counts should reflect the current state of the wedding.