const mongoose = require('mongoose');
const dns = require('dns');

// Force IPv4 for DNS resolution (fixes Windows SRV issues)
dns.setDefaultResultOrder('ipv4first');

const connectDatabase = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      family: 4, // Force IPv4
      serverSelectionTimeoutMS: 10000,
    });

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    console.log(`📊 Database: ${conn.connection.name}`);
  } catch (error) {
    console.error(`❌ Error connecting to MongoDB: ${error.message}`);
    console.error(`💡 Connection string: ${process.env.MONGODB_URI.replace(/\/\/([^:]+):([^@]+)@/, '//<username>:<password>@')}`);
    console.error(`\n🔍 Troubleshooting:`);
    console.error(`   1. Check Network Access in MongoDB Atlas`);
    console.error(`   2. Verify your IP is whitelisted`);
    console.error(`   3. Try using direct connection string (without +srv)\n`);
    process.exit(1);
  }
};

module.exports = connectDatabase;
