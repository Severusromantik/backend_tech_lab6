const Student = require('./models/Student');
const Exam = require('./models/Exam');

const resolvers = {
  Query: {
    // Отримання всіх студентів
    getAllStudents: async () => {
      return await Student.find();
    },
    // Знаходження студента за ID
    getStudentById: async (_, { id }) => {
      return await Student.findById(id);
    },
    
    // Отримання всіх іспитів
    getAllExams: async () => await Exam.find(),
    // Знаходження іспита
    getExamsByStudent: async (_, { studentId }) => await Exam.find({ studentId })
  },

  Mutation: {
    // Додавання нового студента
    addStudent: async (_, { pib, faculty, group, ticket_number }) => {
      const student = new Student({ pib, faculty, group, ticket_number });
      return await student.save();
    },
    // Видалення студента
    deleteStudent: async (_, { id }) => {
      await Student.findByIdAndDelete(id);
      return `Студента з ID ${id} було успішно видалено`;
    },
    // Редагування студента
    updateStudent: async (_, { id, pib, faculty, group, ticket_number }) => {
      const updatedStudent = await Student.findByIdAndUpdate(
        id, 
        { pib, faculty, group, ticket_number }, 
        { new: true } 
      );
      
      if (!updatedStudent) {
        throw new Error('Студента з таким ID не знайдено');
      }
      
      return updatedStudent;
    },

    // Створення іспиту
    addExam: async (_, args) => {
      const exam = new Exam(args);
      return await exam.save();
    },

    // Оновлення іспиту
    updateExam: async (_, { id, ...updateData }) => {
      return await Exam.findByIdAndUpdate(id, updateData, { new: true });
    },

    // Видалення іспиту
    deleteExam: async (_, { id }) => {
      await Exam.findByIdAndDelete(id);
      return "Іспит видалено";
    }
  },

  Student: {
    exams: async (parent) => {
      return await Exam.find({ studentId: parent.id });
    }
  },
  Exam: {
    student: async (parent) => {
      return await Student.findById(parent.studentId);
    }
  }
};

module.exports = resolvers;