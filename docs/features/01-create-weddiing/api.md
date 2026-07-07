# API Contract

## Create Wedding

### Request

POST /api/weddings

```json
{
  "brideName": "Krithika",
  "groomName": "Sagar",
  "slug": "sagar-krithika"
}
```

### Success Response

HTTP 201

```json
{
  "id": "8d4f2b7a-...",
  "brideName": "Krithika",
  "groomName": "Sagar",
  "slug": "sagar-krithika"
}
```

### Error Response

HTTP 409

```json
{
  "message": "Wedding slug already exists."
}
```