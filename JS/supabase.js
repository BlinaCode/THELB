const SUPABASE_URL = "https://frcagaxubaayzaaaxfym.supabase.co";

const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZyY2FnYXh1YmFheXphYWF4ZnltIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY3NDUzNzYsImV4cCI6MjExMjMyMTM3Nn0.tMTMSNoiiADBosbnV6kGhbhCORSrX1H-66c3ndppv7o";

window.supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY,
  {
    auth: {
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: true,
    },
  },
);

console.log("THELB Supabase initialized");
