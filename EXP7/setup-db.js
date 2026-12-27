// Experiment 7: MongoDB Database and Collection Setup
// Run in mongosh with: mongosh --file setup-db.js
// Or copy and run these commands interactively inside mongosh.

// 1. Switch to (or create) the studentDB database
const studentDB = db.getSiblingDB("studentDB");

// 2. Create the students collection
print("\n--- Creating 'students' collection ---");
printjson(studentDB.createCollection("students"));

// 3. Insert one sample student document so studentDB is persisted
print("\n--- Inserting sample student document ---");
printjson(
  studentDB.students.insertOne({
    rollNo: "CSE001",
    name: "Aarav Sharma",
    age: 20,
    branch: "CSE",
  })
);

// 4. Display available databases
print("\n--- Available databases ---");
printjson(studentDB.adminCommand({ listDatabases: 1 }).databases.map((d) => d.name));

// 5. Display collections inside studentDB
print("\n--- Collections in studentDB ---");
printjson(studentDB.getCollectionNames());

// 6. Retrieve and display all student documents
print("\n--- Documents in studentDB.students ---");
printjson(studentDB.students.find().toArray());
