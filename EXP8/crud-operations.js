// Experiment 8: MongoDB CRUD Operations Using mongosh
// Run in mongosh with: mongosh --file crud-operations.js

const studentDB = db.getSiblingDB("studentDB");
const students = studentDB.students;

// Reset collection so the script is repeatable with exact counts (5 inserted -> 4 remaining)
students.deleteMany({});

// 1. CREATE: Insert five student documents using insertMany()
print("\n--- 1. insertMany(): Inserting five student documents ---");
printjson(
  students.insertMany([
    { rollNo: "CSE101", name: "Aarav", age: 19, branch: "CSE" },
    { rollNo: "CSE102", name: "Diya", age: 21, branch: "CSE" },
    { rollNo: "CSE103", name: "Kabir", age: 22, branch: "IT" },
    { rollNo: "CSE104", name: "Meera", age: 20, branch: "ECE" },
    { rollNo: "CSE105", name: "Rohan", age: 23, branch: "IT" },
  ])
);

// 2. READ: Display all student records
print("\n--- 2. find(): All student records (5) ---");
printjson(students.find().toArray());

// 3. READ with comparison operator ($gt): Students older than 20
print("\n--- 3. find({ age: { $gt: 20 } }): Students older than 20 ---");
printjson(students.find({ age: { $gt: 20 } }).toArray());

// 4. UPDATE: Change Diya's (CSE102) age from 21 to 22 using $set
print("\n--- 4. updateOne(): Update CSE102 age to 22 ---");
printjson(students.updateOne({ rollNo: "CSE102" }, { $set: { age: 22 } }));

print("\n--- Verify updated document with findOne() ---");
printjson(students.findOne({ rollNo: "CSE102" }));

// 5. DELETE: Verify filter first, then delete Rohan (CSE105)
print("\n--- 5. Verify document to delete with findOne() ---");
printjson(students.findOne({ rollNo: "CSE105" }));

print("\n--- deleteOne(): Delete CSE105 ---");
printjson(students.deleteOne({ rollNo: "CSE105" }));

// 6. Verify remaining records (should be 4)
print("\n--- 6. Final student records (" + students.countDocuments() + ") ---");
printjson(students.find().toArray());
