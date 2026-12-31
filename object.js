let student = {
  name: "Rahul",
  course: "BCA",
  college: "K.B Jha",
  marks: 80,
  studentInfo: function () {
    this.marks = 90;
    console.log(this.name, this.marks);
  },
};
student.studentInfo();
