// operations.js
// Implements the required Mongoose operations on the Person model.
// Each function follows the Node.js callback convention: function(err, data)

const Person = require('./personModel');

// Create and Save a Record of a Model
// Uses document.save() with a callback as requested.
function createAndSavePerson(done) {
  const jane = new Person({
    name: 'Jane Doe',
    age: 28,
    favoriteFoods: ['pizza', 'pasta']
  });

  // Save the document and call the done callback with (err, data)
  // Mongoose v7's `save()` returns a Promise and no longer accepts a callback.
  // Use the Promise and then call the provided `done(err, data)` callback.
  jane.save()
    .then((data) => done(null, data))
    .catch((err) => done(err));
}

// Create Many Records with model.create()
function createManyPeople(arrayOfPeople, done) {
  // In Mongoose v7, Model.create() returns a Promise and does not accept a callback.
  Person.create(arrayOfPeople)
    .then((people) => done(null, people))
    .catch((err) => done(err));
}

// Use model.find() to Search Your Database by name
function findPeopleByName(personName, done) {
  // Model.find() returns a Query/Promise in Mongoose v7. Use Promise form.
  Person.find({ name: personName })
    .then((people) => done(null, people))
    .catch((err) => done(err));
}

// Use model.findOne() to Return a Single Matching Document by favorite food
function findOneByFood(food, done) {
  Person.findOne({ favoriteFoods: food })
    .then((person) => done(null, person))
    .catch((err) => done(err));
}

// Use model.findById() to Search Your Database By _id
function findPersonById(personId, done) {
  Person.findById(personId)
    .then((person) => done(null, person))
    .catch((err) => done(err));
}

// Perform Classic Updates by Running Find, Edit, then Save
function findEditThenSave(personId, done) {
  const foodToAdd = 'hamburger';
  // In Mongoose v7, Model.findById() returns a Promise.
  Person.findById(personId)
    .then((person) => {
      if (!person) return done(new Error('Person not found'));

      // Add hamburger to favoriteFoods and save. Use Promise form of `save()`.
      person.favoriteFoods.push(foodToAdd);
      return person.save();
    })
    .then((updatedPerson) => done(null, updatedPerson))
    .catch((err) => done(err));

  }
// Perform New Updates on a Document Using model.findOneAndUpdate()
function findAndUpdate(personName, done) {
  // set age to 20 and return the updated document
  Person.findOneAndUpdate({ name: personName }, { age: 20 }, { new: true })
    .then((updatedDoc) => done(null, updatedDoc))
    .catch((err) => done(err));
}

// Delete One Document Using model.findByIdAndRemove
function removeById(personId, done) {
  Person.findByIdAndRemove(personId)
    .then((removedDoc) => done(null, removedDoc))
    .catch((err) => done(err));
}

// Delete Many Documents with model.remove()
// Note: Model.remove() is deprecated in newer Mongoose versions; deleteMany is preferred.
function removeManyPeople(done) {
  // Use deleteMany (preferred) — returns a Promise. If you specifically
  // need Model.remove(), it is deprecated in newer Mongoose versions.
  Person.deleteMany({ name: 'Mary' })
    .then((result) => done(null, result))
    .catch((err) => done(err));
}

// Chain Search Query Helpers to Narrow Search Results
function queryChain(done) {
  Person.find({ favoriteFoods: 'burritos' })
    .sort({ name: 1 })
    .limit(2)
    .select('-age') // hide age
    .exec()
    .then((data) => done(null, data))
    .catch((err) => done(err));
}

module.exports = {
  createAndSavePerson,
  createManyPeople,
  findPeopleByName,
  findOneByFood,
  findPersonById,
  findEditThenSave,
  findAndUpdate,
  removeById,
  removeManyPeople,
  queryChain
};
