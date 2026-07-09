const students = [
  { name: "Adib", age: 21, score: 90, isActive: true, major: "Informatics" },
  { name: "Ayu", age: 20, score: 82, isActive: true, major: "Design" },
  { name: "Budi", age: 22, score: 70, isActive: false, major: "Business" },
  { name: "Citra", age: 19, score: 95, isActive: true, major: "Informatics" },
  { name: "Doni", age: 21, score: 60, isActive: false, major: "Design" },
  { name: "Eva", age: 20, score: 88, isActive: true, major: "Business" },
  { name: "Fajar", age: 23, score: 76, isActive: true, major: "Informatics" },
  { name: "Gina", age: 19, score: 91, isActive: true, major: "Medicine" },
  { name: "Hadi", age: 22, score: 55, isActive: false, major: "Law" },
  { name: "Intan", age: 20, score: 85, isActive: true, major: "Design" },
];

const getActiveStudents = (students) =>
  students.filter(student => student.isActive);

const getTopStudents = (students) =>
  students.filter(student => student.score > 80);

const getAllNames = (students) =>
  students.map(student => student.name);

const findByName = (students, name) =>
  students.find(student =>
    student.name.toLowerCase() === name.toLowerCase()
  );

const getAverageScore = (students) => {
  const total = students.reduce(
    (sum, student) => sum + student.score,
    0
  );

  return total / students.length;
};

const getByMajor = (students, major) =>
  students.filter(student => student.major === major);

const sortByScoreDesc = (students) =>
  [...students].sort((a, b) => b.score - a.score);

console.log(getActiveStudents(students));
console.log(getTopStudents(students));
console.log(getAllNames(students));
console.log(findByName(students, "citra"));
console.log(getAverageScore(students));
console.log(getByMajor(students, "Design"));
console.log(sortByScoreDesc(students));