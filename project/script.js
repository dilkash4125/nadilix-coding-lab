let studentForm = document.getElementById("studentForm");

let result = document.getElementById("result");

studentForm.addEventListener("submit", function (event) {
  event.preventDefault();

  // Get input values

  let studentName = document.getElementById("studentName").value;

  let fatherName = document.getElementById("fatherName").value;

  let studentClass = document.getElementById("studentClass").value;

  // Remove empty message

  let emptyMessage = document.querySelector(".empty-message");

  if (emptyMessage) {
    emptyMessage.remove();
  }

  // Create student card

  let card = document.createElement("article");

  card.classList.add("student-card");

  // Add student details

  let heading = document.createElement("h3");
  heading.textContent = studentName;

  let father = document.createElement("p");
  father.textContent = "Father Name: " + fatherName;

  let studentClassElement = document.createElement("p");
  studentClassElement.textContent = "Class: " + studentClass;

  // Append details to card

  card.appendChild(heading);
  card.appendChild(father);
  card.appendChild(studentClassElement);

  // Show card in result box

  result.appendChild(card);

  // Reset form

  studentForm.reset();

  // Success message
  alert("Student form submitted successfully!");
});
