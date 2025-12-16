const mongoose = require('mongoose');

const MONGO_URI = 'mongodb://localhost:27017/Week8';

mongoose.connect(MONGO_URI);

const db = mongoose.connection;

db.on('error', (err) => {
  console.log('Connection error:', err);
});

db.once('open', () => {
  console.log('Connected to MongoDB successfully!');
  console.log('Database: Week8');
});

const PersonSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  Gender: String,
  Salary: Number
});

const Person = mongoose.model('Person', PersonSchema, 'personCollection');

const person1 = new Person({
  name: 'Jacky',
  age: 36,
  Gender: 'Male',
  Salary: 3456
});

person1.save()
  .then((doc) => {
    console.log('Single document inserted:');
    console.log(doc);
  })
  .catch((err) => {
    console.error('Error inserting single:', err);
  });

const people = [
  { name: 'Simon', age: 42, Gender: 'Male', Salary: 3456 },
  { name: 'Neesha', age: 23, Gender: 'Female', Salary: 1000 },
  { name: 'Mary', age: 27, Gender: 'Female', Salary: 5402 },
  { name: 'Mike', age: 40, Gender: 'Male', Salary: 4519 }
];

Person.insertMany(people)
  .then((docs) => {
    console.log('Multiple documents inserted:');
    console.log(docs);
  })
  .catch((err) => {
    console.error('Error inserting multiple:', err);
  });

Person.find({}).limit(5)
  .then((docs) => {
    console.log('All documents (limit 5):');
    console.log(docs);
  })
  .catch((err) => {
    console.error('Error reading:', err);
  });

Person.find({ age: { $gt: 25 }, Gender: 'Female' })
  .then((docs) => {
    console.log('Females older than 25:');
    console.log(docs);
  })
  .catch((err) => {
    console.error('Error in filter:', err);
  });

Person.countDocuments()
  .then((count) => {
    console.log('Total documents:', count);
  })
  .catch((err) => {
    console.error('Error counting:', err);
  });

Person.updateMany({ Gender: 'Female' }, { Salary: 5555 })
  .then((result) => {
    console.log('Update result:');
    console.log(result);
  })
  .catch((err) => {
    console.error('Error updating:', err);
  });

Person.deleteMany({ age: { $gte: 25 } })
  .then((result) => {
    console.log('Delete result:');
    console.log(result);
    console.log('All operations finished!');
  })
  .catch((err) => {
    console.error('Error deleting:', err);
  });