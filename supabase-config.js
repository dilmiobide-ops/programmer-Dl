// ============================================
// Supabase Configuration
// ============================================
// 1. Go to https://supabase.com → your project → Settings → API
// 2. Copy "Project URL" and "anon public" key and paste them below.
// 3. This same file is used by index.html (contact form) and dashboard.html.

const SUPABASE_URL = 'https://klpbmbwjspoumxtwtiwc.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_85ybMCDoNAFMvJV4A0Zlcw_EhugKTkG';

const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
