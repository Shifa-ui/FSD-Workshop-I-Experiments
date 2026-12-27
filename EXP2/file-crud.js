// Experiment 2: File CRUD Operations Using the Node.js fs Module
// Perform Create, Read, Update (append), and Delete operations asynchronously
// using the promise-based fs module with try/catch error handling.

const fs = require('fs/promises');

const fileName = 'notes.txt';

async function runFileCRUD() {
  try {
    // 1. CREATE: Create the file and write initial text
    await fs.writeFile(fileName, 'FSD Workshop-I', 'utf8');
    console.log('File created.');

    // 2. READ: Read and display the original content
    const originalContent = await fs.readFile(fileName, 'utf8');
    console.log('Original content:');
    console.log(originalContent);

    // 3. UPDATE: Append new text to the existing file
    await fs.appendFile(fileName, '\nLearning Node.js file system module.', 'utf8');

    // Read the file again and display the updated content
    const updatedContent = await fs.readFile(fileName, 'utf8');
    console.log('\nUpdated content:');
    console.log(updatedContent);

    // 4. DELETE: Delete the file
    await fs.unlink(fileName);
    console.log('\nFile deleted.');

    // Verify that notes.txt is no longer present
    try {
      await fs.access(fileName);
      console.log(`\nVerification: ${fileName} still exists.`);
    } catch {
      console.log(`\nVerification: ${fileName} is no longer present after the program completes.`);
    }
  } catch (err) {
    console.error('File operation failed:', err.message);
  }
}

runFileCRUD();
