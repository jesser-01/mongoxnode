// db.js
// Loads environment variables and connects to MongoDB using Mongoose.
// Export the mongoose instance for use in other modules.
require('dotenv').config();
const mongoose = require('mongoose');

const uri = process.env.MONGO_URI;
if (!uri) {
  console.error('ERROR: MONGO_URI not set. Create a `.env` file from `.env.sample`.');
  process.exit(1);
}

// Connect to MongoDB. Using the recommended options.
mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });

module.exports = mongoose;
