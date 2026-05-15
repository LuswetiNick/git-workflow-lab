// Simple test file
const greet = require('./app');

test('greet returns greeting', () => {
  expect(greet('World')).toBe('Hey there, World!');
});
