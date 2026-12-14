import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL = 'https://ipazgvlqwrhqbbmmtjxn.supabase.co'

const SUPABASE_ANON_KEY = 'sb_publishable_hjgzNRvtOLkBrJjuMDhiTg_Lg36kVAs'

export const supabase = createClient(
  SUPABASE_URL,
    SUPABASE_ANON_KEY
    )