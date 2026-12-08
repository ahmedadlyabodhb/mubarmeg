/* Supabase configuration for the contact form and the admin inbox.
   Leave both values empty and the site still works: the contact form then
   shows the email address instead of sending, and /admin says it is not set up.
   Paste the two values from Supabase (Project Settings, API):
     url     - Project URL, e.g. https://abcdefghijklm.supabase.co
     anonKey - the "anon public" key. It is designed to be public; row level
               security is what protects the data. Never put the service_role
               key in this file. */
window.MUBARMEG_SUPABASE = {
  url: "",
  anonKey: ""
};
