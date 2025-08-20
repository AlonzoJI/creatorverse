import { createClient } from '@supabase/supabase-js';

const URL = 'https://qvrfapdizthkfvucteoj.supabase.co';
const API_KEY = 'sb_publishable_LuSWeh0X8hJ2LDfJ8I5_pA_uC0K0gr2';

export const supabase = createClient(URL, API_KEY);