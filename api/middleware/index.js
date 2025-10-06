const fs = require('fs');
const path = require('path');

const middlewareArray = [];

// Read all files in the current directory
fs.readdirSync(__dirname)
  .filter(file => file !== 'index.js' && file.endsWith('.js'))
  .forEach(file => {
    // Require the middleware file and push it into the array
    const middleware = require(path.join(__dirname, file));
    middlewareArray.push(middleware);
  });

// Export a single array containing all the middleware
module.exports = middlewareArray;