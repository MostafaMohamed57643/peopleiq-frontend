import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://eauohhhrzhqsmaktglaf.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVhdW9oaGhyemhxc21ha3RnbGFmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODAxNzQ3NTMsImV4cCI6MjA5NTc1MDc1M30.1V6OQYljeAq7RC_YNE-nh07E1nM8Av46hEiNbugwkg8'

export const supabase = createClient(supabaseUrl, supabaseKey)