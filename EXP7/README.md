# Experiment 7: MongoDB Database and Collection Setup

## Interactive `mongosh` Commands (Local MongoDB)

Open PowerShell or VS Code Terminal and run:

```powershell
mongosh
```

Then execute these commands one by one:

```javascript
use studentDB

db.createCollection("students")

db.students.insertOne({
  rollNo: "CSE001",
  name: "Aarav Sharma",
  age: 20,
  branch: "CSE"
})

show dbs

show collections

db.students.find()
```

## Run as a Script

```powershell
cd EXP7
mongosh --file setup-db.js
```

> **Note:** MongoDB only displays a database in `show dbs` after at least one document is inserted into it. Never store real Atlas passwords or connection strings in Git.
