const studentController = require('./controllers/studentController');

console.log('Available functions in studentController:');
console.log(Object.keys(studentController));

console.log('\nChecking each function:');
Object.keys(studentController).forEach(key => {
  console.log(`${key}: ${typeof studentController[key]}`);
});