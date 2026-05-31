import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://qiieehxfksmlaglnuays.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFpaWVlaHhma3NtbGFnbG51YXlzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODAwNTkxNTMsImV4cCI6MjA5NTYzNTE1M30.PT9HuCvpFvFVBRER597oV02wbb6lKhmcIWJ1QOgma-I'

export const supabase = createClient(supabaseUrl, supabaseKey)

