// Fill these in (the anon key is safe to expose; security comes from RLS policies)
window.CFG = {
  SUPABASE_URL: "https://myqhfybjwlysgqpfrkrd.supabase.co",
  SUPABASE_ANON_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im15cWhmeWJqd2x5c2dxcGZya3JkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTczNDU1MzcsImV4cCI6MjExMjkyMTUzN30.BvoqxYXD6CqlMFm9Son5aS2Kkl9L08_fAPr1hhW5z2s"
};

window.CFG.ready = Boolean(
  window.CFG.SUPABASE_URL &&
  window.CFG.SUPABASE_ANON_KEY &&
  !window.CFG.SUPABASE_URL.startsWith("YOUR_") &&
  !window.CFG.SUPABASE_ANON_KEY.startsWith("YOUR_")
);