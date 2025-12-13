import { createClient } from '@supabase/supabase-js';

// NOTE: In a production environment, never hardcode keys. Use process.env.
// Ensure your Supabase project has "Email Confirmation" enabled in Auth settings for maximum security.
const SUPABASE_URL = process.env.REACT_APP_SUPABASE_URL || 'https://bdzpvdinqwbrbioilzdg.supabase.co';
const SUPABASE_ANON_KEY = process.env.REACT_APP_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJkenB2ZGlucXdicmJpb2lsemRnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjU2MTcxNTcsImV4cCI6MjA4MTE5MzE1N30.B2QWizayUxTrAkCtxGuspqzG5Vl0TfBGjpifZZXbvBA';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    persistSession: true, // Required for persistent login (default is true)
    autoRefreshToken: true, // Automatically refreshes the token
    detectSessionInUrl: true // Required for email verification redirection
  }
});
