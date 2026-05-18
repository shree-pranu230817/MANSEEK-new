// Supabase Configuration
// Make sure to replace 'YOUR_SUPABASE_PROJECT_URL' with your actual Supabase project URL.
const supabaseUrl = 'YOUR_SUPABASE_PROJECT_URL';
const supabaseKey = 'YOUR_SUPABASE_ANON_KEY'; // Replace with your actual anon key

// Initialize the Supabase client
// Requires the Supabase JS library to be loaded via CDN in the HTML:
// <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
const supabase = window.supabase.createClient(supabaseUrl, supabaseKey);

console.log('Supabase client initialized');
