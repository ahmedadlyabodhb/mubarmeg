
## Contact form and the admin inbox (Supabase)

The site is static, so messages live in Supabase on its free tier. Two halves:

- `assets/forms.js` sends the contact form to the `messages` table. With an empty config it shows the
  email address instead of sending, and the page keeps working.
- `assets/admin.js` runs `/admin/` and `/ar/admin/`: email and password sign-in, newest messages first,
  mark as read, sign out. Both pages are `noindex`, left out of the sitemap, and linked from nowhere.

Fill in `assets/supabase-config.js`. It is the only file to edit:

| Value | Where it comes from |
| --- | --- |
| `url` | Supabase, Project Settings, API, Project URL |
| `anonKey` | Supabase, Project Settings, API, the `anon public` key |

The anon key is public by design: row level security is what protects the table. Never put the
`service_role` key in this file or anywhere in the repository.

Run `gen/supabase.sql` once in the Supabase SQL editor. It creates the table and the policies: insert
for `anon`, select and update for `authenticated`, and no delete policy at all.

Then create the single admin user in Supabase under Authentication, Users, Add user, and turn off
"Allow new users to sign up" so no one else can create an account.
