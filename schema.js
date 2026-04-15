const { gql } = require('apollo-server-express');

const typeDefs = gql`
  # Опис студента
  type Student {
    id: ID!
    pib: String!
    faculty: String!
    group: String!
    ticket_number: String!
    exams: [Exam]
  }

  # Опис іспита
  type Exam {
    id: ID!
    subject: String!
    grade: Int!
    exam_date: String
    teacher: String
    studentId: ID!
    student: Student 
  }

  # Описуємо функціонал запиту (Query)
  type Query {
    getAllStudents: [Student]
    getStudentById(id: ID!): Student

    getAllExams: [Exam]
    getExamsByStudent(studentId: ID!): [Exam]
  }

  # Описуємо функціонал змін (Mutation)
  type Mutation {
    addStudent(pib: String!, faculty: String!, group: String!, ticket_number: String!): Student
    deleteStudent(id: ID!): String
    updateStudent(id: ID!, pib: String, faculty: String, group: String, ticket_number: String): Student

    addExam(subject: String!, grade: Int!, teacher: String, studentId: ID!): Exam
    updateExam(id: ID!, subject: String, grade: Int, teacher: String): Exam
    deleteExam(id: ID!): String
  }
`;

module.exports = typeDefs;