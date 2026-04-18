import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
import path from 'path';

// Load .env.local
dotenv.config({ path: path.join(process.cwd(), '.env.local') });

const uri = process.env.MONGODB_URI;

async function runDiagnostics() {
  console.log('--- MONGODB DIAGNOSTICS ---');
  console.log('Current Time:', new Date().toISOString());
  
  if (!uri) {
    console.error('ERROR: MONGODB_URI not found in .env.local');
    return;
  }

  // Basic URI check (redacting password)
  const maskedUri = uri.replace(/:([^@]+)@/, ':****@');
  console.log('Connecting to:', maskedUri);

  try {
    console.log('\nStep 1: Testing SRV DNS resolution...');
    // SRV resolution happens inside mongoose.connect, but we'll try the full connect
    
    console.log('Step 2: Attempting connection...');
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 10000,
    });
    
    console.log('✅ SUCCESS: Connected to MongoDB Atlas!');
    console.log('Database Name:', conn.connection.name);
    
    await mongoose.connection.close();
    console.log('Connection closed.');

  } catch (err: any) {
    console.error('\n❌ FAILURE: Connection failed.');
    console.error('Error Name:', err.name);
    console.error('Error Code:', err.code);
    console.error('Message:', err.message);

    if (err.message.includes('ECONNREFUSED')) {
      console.log('\nPOSSIBLE CAUSE: Your IP might not be whitelisted or port 27017 is blocked.');
    } else if (err.message.includes('QUERYSRV')) {
      console.log('\nPOSSIBLE CAUSE: DNS SRV record resolution failed. Try using a non-SRV connection string.');
    } else if (err.message.includes('Authentication failed')) {
      console.log('\nPOSSIBLE CAUSE: Your database user password in .env.local is incorrect.');
    }
  }
  
  console.log('\n--- DIAGNOSTICS COMPLETE ---');
  process.exit();
}

runDiagnostics();
