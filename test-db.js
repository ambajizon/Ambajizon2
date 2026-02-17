require('dotenv').config();
const { Client } = require('pg');

async function testConnection(url) {
    console.log(`Testing Pooler Connection...`);
    const client = new Client({
        connectionString: url,
        ssl: { rejectUnauthorized: false }
    });
    try {
        await client.connect();
        console.log("✅ Pooler Connection Successful!");
        await client.end();
    } catch (err) {
        console.error("❌ Pooler Connection Failed:", err.message);
    }
}

testConnection(process.env.DATABASE_URL);
