# Architecture Notes

## Area separation

- `public/` — open information pages
- `student/` — student account and participation journey
- `admin/` — organizer operations; intended to be deployed behind stricter access controls
- `judge/` — evaluation workflow
- `post-event/` — public and participant-facing outcomes
- `shared/` — design system, event data, shared authentication and page behaviour

## Current data layer

The demonstration uses `localStorage` through the `Store` object in `shared/js/app.js`.

Keys used:

- `mctf_user` — active session
- `mctf_users` — registered student accounts
- `mctf_selection` — current event selection
- `mctf_registrations` — submitted registrations
- `mctf_announcements` — published announcements
- `mctf_team` — hackathon team
- `mctf_submissions` — submission filenames
- `mctf_pending_reg` — current payment registration

## Backend migration

Replace localStorage calls with server API requests. Recommended endpoints:

```text
POST   /api/auth/register
POST   /api/auth/login
POST   /api/auth/logout
GET    /api/events
GET    /api/events/:id
POST   /api/registrations
GET    /api/registrations/me
POST   /api/payments/proof
GET    /api/admin/participants
PATCH  /api/admin/payments/:id
POST   /api/judge/evaluations
GET    /api/results
GET    /api/certificates/:id/verify
```

Every admin and judge endpoint must validate the session and role on the server.

## Deployment recommendation

For production, serve the admin portal under stricter controls, optionally at `admin.yourdomain.com`, and keep it on a private API boundary. Frontend hiding is not authorization.
