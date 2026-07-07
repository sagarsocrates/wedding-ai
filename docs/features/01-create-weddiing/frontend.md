# Frontend Specification

## Route

/

---

## Page Title

Create Your Wedding

---

## Subtitle

Let's begin by creating your wedding.

You can edit these details later.

---

## Components

### Groom Name

Type

Text Input

Required

Yes

Maximum Length

100

Placeholder

Enter Groom Name

---

### Bride Name

Type

Text Input

Required

Yes

Maximum Length

100

Placeholder

Enter Bride Name

---

### Wedding Slug

Type

Text Input

Required

Yes

Auto Generated

Yes

Editable

Yes

Validation

* lowercase
* numbers
* hyphen
* unique

Example

sagar-krithika

---

### Continue Button

Primary Button

Text

Continue

Disabled

Until required fields are valid.

---

## Behaviour

When Groom Name or Bride Name changes,

Automatically generate the slug.

If the user edits the slug manually,

stop automatic generation.

---

## Validation

Bride Name

* Required

Groom Name

* Required

Slug

* Required
* Unique
* Lowercase only
* Hyphen allowed

---

## Loading State

Disable button.

Show loading spinner.

---

## Error State

Display inline validation.

Display server validation errors.

---

## Success

Navigate to

/events
