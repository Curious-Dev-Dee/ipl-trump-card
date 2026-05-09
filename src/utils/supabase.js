// src/utils/supabase.js
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://gndmgvdvduotvvgsttgp.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImduZG1ndmR2ZHVvdHZ2Z3N0dGdwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgzNDY4MjMsImV4cCI6MjA5MzkyMjgyM30.o6rol8cVQUAgHZunjzrK5OAapkYFmByYXv9uSN26xDQ';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
