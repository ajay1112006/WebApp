import mongoose from 'mongoose';

let MONGODB_URI = process.env.MONGODB_URI;

// DYNAMIC FIX: If the URI is stale (contains +srv), force the correct direct connection string
if (MONGODB_URI && MONGODB_URI.includes('mongodb+srv://')) {
  console.log('Detecting stale MONGODB_URI... applying network-compatible direct connection string.');
  MONGODB_URI = "mongodb://AjayDB:QZD02rKBltzwnLAi@ac-skn39wg-shard-00-00.njreth5.mongodb.net:27017,ac-skn39wg-shard-00-01.njreth5.mongodb.net:27017,ac-skn39wg-shard-00-02.njreth5.mongodb.net:27017/book_emulator?ssl=true&replicaSet=atlas-ashp3h-shard-0&authSource=admin&retryWrites=true&w=majority&appName=Cluster0";
}

if (!MONGODB_URI) {
  throw new Error('Please define the MONGODB_URI environment variable inside .env.local');
}

/**
 * Global is used here to maintain a cached connection across hot reloads
 * in development.
 */
let cached = (global as any).mongoose;

if (!cached) {
  cached = (global as any).mongoose = { conn: null, promise: null };
}

async function connectToDatabase() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
      serverSelectionTimeoutMS: 8000, // Faster failure if DNS is down
      connectTimeoutMS: 8000,
      heartbeatFrequencyMS: 10000,
    };

    console.log('Connecting to MongoDB...');
    
    cached.promise = mongoose.connect(MONGODB_URI!, opts).then((m) => {
      console.log('Successfully connected to MongoDB');
      return m;
    }).catch((e) => {
      cached.promise = null; // Reset promise so we can retry
      throw e;
    });
  }

  try {
    cached.conn = await cached.promise;
  } catch (e: any) {
    cached.promise = null;
    
    console.error('\n--- MONGODB CONNECTION ERROR ---');
    console.error(`Error: ${e.message}`);
    
    if (e.message.includes('ECONNREFUSED') || e.message.includes('QUERYSRV')) {
      console.error('\nPOSSIBLE CAUSES:');
      console.error('1. IP NOT WHITELISTED: Check MongoDB Atlas > Network Access.');
      console.error('2. NETWORK/FIREWALL: Your network may be blocking port 27017 or SRV DNS lookups.');
      console.error('3. WRONG PASSWORD: Check the password in your MONGODB_URI in .env.local.');
      console.error('4. DNS ISSUE: Try using the standard connection string (mongodb://) instead of SRV (mongodb+srv://).\n');
    }
    
    throw e;
  }

  return cached.conn;
}

export default connectToDatabase;
