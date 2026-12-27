// Experiment 4: Building a Basic GraphQL API
// Set up a basic GraphQL API using Express and express-graphql with GraphiQL enabled.

import express from 'express';
import { buildSchema } from 'graphql';
import { graphqlHTTP } from 'express-graphql';

const app = express();
const PORT = 4000;

// Sample student records
const students = [
  { id: '1', name: 'Aarav', age: 20, branch: 'CSE' },
  { id: '2', name: 'Diya', age: 21, branch: 'IT' },
];

// Define the GraphQL schema
const schema = buildSchema(`
  type Student {
    id: ID!
    name: String!
    age: Int!
    branch: String!
  }

  type Query {
    students: [Student]
    student(id: ID!): Student
  }
`);

// Define resolver functions
const root = {
  students: () => students,
  student: ({ id }) => students.find((s) => s.id === id),
};

// Attach GraphQL middleware to /graphql and enable GraphiQL
app.use(
  '/graphql',
  graphqlHTTP({
    schema,
    rootValue: root,
    graphiql: true,
  })
);

// Start the server
app.listen(PORT, () => {
  console.log(`GraphQL API running at http://localhost:${PORT}/graphql`);
});
