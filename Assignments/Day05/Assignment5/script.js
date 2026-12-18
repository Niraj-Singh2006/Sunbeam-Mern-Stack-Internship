const students = [
  {
    id: 1,
    name: "Rahul Patil",
    email: "rahul@gmail.com",
    course: "MERN Stack",
    marks: 85,
    city: "Pune",
    isActive: true,
  },
  {
    id: 2,
    name: "Priya Sharma",
    email: "priya@gmail.com",
    course: "Java",
    marks: 92,
    city: "Mumbai",
    isActive: true,
  },
  {
    id: 3,
    name: "Amit Deshmukh",
    email: "amit@gmail.com",
    course: "Python",
    marks: 68,
    city: "Pune",
    isActive: false,
  },
  {
    id: 4,
    name: "Sneha Joshi",
    email: "sneha@gmail.com",
    course: "MERN Stack",
    marks: 75,
    city: "Nashik",
    isActive: true,
  },
  {
    id: 5,
    name: "Rohan Shinde",
    email: "rohan@gmail.com",
    course: "Java",
    marks: 55,
    city: "Mumbai",
    isActive: true,
  },
  {
    id: 6,
    name: "Neha Pawar",
    email: "neha@gmail.com",
    course: "Python",
    marks: 88,
    city: "Pune",
    isActive: true,
  },
];

for (let n of students) {
  console.log(
    "id : " +
      n.id +
      "\n" +
      "name : " +
      n.name +
      "\n" +
      "email : " +
      n.email +
      "\n" +
      "course : " +
      n.course +
      "\n" +
      "marks : " +
      n.marks +
      "\n" +
      "city : " +
      n.city +
      "\n" +
      "Active Status : " +
      (n.isActive ? "Active" : "Not Active"),
  );
}

let res2 = students.map((s) => {
  return {
    name: s.name,
    email: s.email,
    course: s.course,
  };
});

console.log(res2);

let res3 = students.filter((s) => {
  return s.course === "MERN Stack";
});

console.log(res3);

let res4 = students.filter((s) => {
  return s.marks > 75;
});

console.log(res4);

let res5 = students.find((s) => {
  return s.id === 3;
});

console.log(res5);

let res6 = [...students].sort((a, b) => {
  return b.marks - a.marks;
});

console.log(res6);

let res = students.map((s) => {
  return s.name.toUpperCase();
});

console.log(res);
