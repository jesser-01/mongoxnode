// personModel.js
// Defines the Person schema and model using Mongoose.
const mongoose = require('./db');
const { Schema } = mongoose;

// Person Prototype:
// - name: string (required)
// - age: number
// - favoriteFoods: array of strings
const personSchema = new Schema({
  name: { type: String, required: true },
  age: Number,
  favoriteFoods: [String]
});

module.exports = mongoose.model('Person', personSchema);
