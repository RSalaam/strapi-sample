---
title: "A brief, AI-generated detail on API scopes"
description: "This article describes what API scopes are and why they're important."
---
API scopes define what an application is allowed to do on a user's behalf once it has been granted access. Rather than giving an app full control over an account, scopes let you break permissions into narrow, specific pieces — like  `profile:read` or `orders:write` — so an app only gets the access it actually needs.

When a user authorizes an application, they're shown exactly which scopes it's requesting. This transparency is what makes scoped access trustworthy: a calendar app asking for `events:read` looks very different from one asking for `events:read` and `events:write`.
Why scopes matter:

**Least privilege**. Apps should only be able to do what they need to function, nothing more. If a read-only reporting tool is compromised, scoped access limits the damage to reading data — it can't delete or modify anything.

**User trust**. Clear, granular scopes let users make informed decisions about what they're authorizing, rather than granting blanket access on faith.

**Easier auditing**. When permissions are scoped, it's straightforward to see which integrations can touch which data, which matters a lot during security reviews.

**Safer revocation**. If an integration is compromised or no longer needed, you can revoke its specific scope without disrupting other integrations tied to the same account.

**A quick example**:
A note-taking preview app that syncs with a cloud storage API might request `files:read` to a specific folder, but has no reason to request `files:write` or access to unrelated folders. Well-designed APIs enforce this by rejecting requests for actions outside the granted scope, even if the token is otherwise valid.
Scopes are usually defined by the API provider and requested during the OAuth authorization flow, then encoded into the access token so the API can check them on every request.
