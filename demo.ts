interface Student {
  readonly id: number;
}

const student: Student = {
  id: 101,
};

student.id = 102;

console.log(student.id);
