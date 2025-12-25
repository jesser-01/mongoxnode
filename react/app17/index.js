// index.js
// Demo runner to exercise the operations implemented in `operations.js`.
// Run `node index.js demo` to run the demo (after setting MONGO_URI in `.env`).

const ops = require('./operations');

function logResult(title) {
  return function (err, data) {
    console.log('---', title, '---');
    if (err) return console.error('Error:', err);
    console.log(JSON.stringify(data, null, 2));
  };
}

if (process.argv[2] === 'demo') {
  // 1) create and save one person
  ops.createAndSavePerson(function (err, data) {
    logResult('createAndSavePerson')(err, data);

    // 2) create many people
    const arrayOfPeople = [
      { name: 'Mary', age: 25, favoriteFoods: ['burritos', 'salad'] },
      { name: 'John', age: 30, favoriteFoods: ['burritos'] },
      { name: 'Mary', age: 32, favoriteFoods: ['sushi'] },
      { name: 'Alice', age: 28, favoriteFoods: ['burritos', 'hamburger'] }
    ];

    ops.createManyPeople(arrayOfPeople, function (err, people) {
      logResult('createManyPeople')(err, people);

      // 3) find people named Mary
      ops.findPeopleByName('Mary', function (err, peopleNamedMary) {
        logResult('findPeopleByName - Mary')(err, peopleNamedMary);

        // 4) find one by favorite food
        ops.findOneByFood('pizza', function (err, personWithPizza) {
          logResult('findOneByFood - pizza')(err, personWithPizza);

          // 5) find one by favorite food 'burritos'
          ops.findOneByFood('burritos', function (err, personWithBurritos) {
            logResult('findOneByFood - burritos')(err, personWithBurritos);

            // 6) find by id (use one of the created people if available)
            const someId = people && people[0] && people[0]._id ? people[0]._id : null;
            if (someId) {
              ops.findPersonById(someId, logResult('findPersonById'));

              // 7) find, edit then save (add hamburger to the first person's favoriteFoods)
              ops.findEditThenSave(someId, logResult('findEditThenSave'));
            }

            // 8) findOneAndUpdate set age 20 for 'John'
            ops.findAndUpdate('John', logResult('findOneAndUpdate - John'));

            // 9) remove by id (remove the first created person from createAndSavePerson result)
            // Note: using the id from the very first created document is safer; we used `data` there.
            // For demo simplicity, try removing `someId` above if available.
            if (someId) {
              ops.removeById(someId, logResult('removeById'));
            }

            // 10) remove many people named Mary
            ops.removeManyPeople(logResult('removeManyPeople - Mary'));

            // 11) query chain for burritos
            ops.queryChain(logResult('queryChain - burritos'));
          });
        });
      });
    });
  });
} else {
  console.log('No demo argument passed. Run `node index.js demo` after setting `.env`.');
}
