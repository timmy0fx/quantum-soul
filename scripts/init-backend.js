const { createClient } = require('@supabase/supabase-js');

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!SUPABASE_URL || !SUPABASE_SERVICE_KEY) {
  console.error('Missing credentials in .env.local');
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY);

async function setup() {
  console.log('--- Initializing Quantum Soul Backend ---');
  
  // 1. Check connection
  const { data, error } = await supabase.from('tracks').select('count', { count: 'exact', head: true });
  if (error && error.code !== '42P01') { // 42P01 is "relation does not exist", which is expected if not created
    console.error('Connection error:', error.message);
    process.exit(1);
  }
  console.log('✅ Connection to Supabase successful.');

  console.log('\n--- Action Required ---');
  console.log('Since I cannot run raw SQL migrations directly via the JS client without a custom RPC,');
  console.log('please copy the contents of "supabase/migrations/20260312_initial_schema.sql"');
  console.log('into the Supabase SQL Editor in your dashboard and click RUN.');
  
  // 2. Try to create storage bucket
  console.log('\n--- Provisioning Storage ---');
  const { data: bucket, error: bucketError } = await supabase.storage.createBucket('assets', {
    public: true
  });
  
  if (bucketError) {
    if (bucketError.message.includes('already exists')) {
      console.log('ℹ️ Storage bucket "assets" already exists.');
    } else {
      console.error('Error creating bucket:', bucketError.message);
    }
  } else {
    console.log('✅ Storage bucket "assets" created successfully.');
  }

  console.log('\n--- Setup Script Finished ---');
}

setup();
