const firstName="ayu";
const lastName="putri";

const getFullNames= (first,last)=>`Nama depan : ${first} ,  nama belakang : ${last}`;
const inisial =(first, last) => first[0] + last[0];

console.log("Latihan 1");
console.log("dengan nama :" + getFullNames(firstName, lastName));
console.log("inisial nya adalah" + inisial(firstName, lastName));

const student={
    name:"Budi",
    grade:"A",
    score:"92",
    address:{
        city:"bandung",
        province:"Jawa Barat",
    },
};

const {name, grade,score, address:{city}}=student;

console.log("Latihan 2-- Destructing");
console.log(`${name} mendapat grade ${grade} dengan nilai ${score} dari ${city}`);

const students=[
{name:"Ayu", score:88, isActive:true},
{name:"Bayu", score:89, isActive:false},
{name:"Adib", score:70, isActive:true},
{name:"tomi", score:67, isActive:true},
{name:"andre", score:90, isActive:false},
{name:"Putri", score:80, isActive:false},
{name:"Tamaya", score:75, isActive:true},
{name:"Hari", score:65, isActive:false},
{name:"lambang", score:88, isActive:true},
];

const getActiveStudent = (students) =>
    students.filter(student=>student.isActive);
const getTopStudent= (students)=>
    students.filter(student=>student.score>89);
const getAllName=(students)=>
    students.map(student=>student.name);
const findStudent=(students,name)=>
    students.find(student=>student.name === name);

console.log("Latihan 3");
console.log(getActiveStudent(students));
console.log(getTopStudent(students));
console.log(getAllName(students));
console.log(findStudent(students, "Bayu"));

const user = {
    name:"Ayu",
    role:"Student",
    score:80,   
};
const updateRole={
    ...user,
    role:"Data Scientist",
};

const verifiedUser={
    ...user,
    isVerified: true,
}

console.log("latihan 4")
console.log(user)
console.log(updateRole)
console.log(verifiedUser)

