const form = document.getElementById("registrationForm");
const studentData = document.getElementById("studentData");

let students = [];

form.addEventListener("submit", function (e) {
  e.preventDefault();

  clearErrors();

  const fullName = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const confirmPassword = document.getElementById("confirmPassword").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const course = document.getElementById("course").value;
  const message = document.getElementById("message").value.trim();

  const gender = document.querySelector('input[name="gender"]:checked');

  const hobbies = [];
  document.querySelectorAll('.hobby-box input:checked')
    .forEach(hobby => hobbies.push(hobby.value));

  let isValid = true;

  // Name Validation
  if (fullName === "") {
    showError("fullName", "Full name is required");
    isValid = false;
  }

  // Email Validation
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    showError("email", "Enter valid email");
    isValid = false;
  }

  // Password Validation
  if (password.length < 6) {
    showError("password", "Password must be at least 6 characters");
    isValid = false;
  }

  // Confirm Password
  if (password !== confirmPassword) {
    showError("confirmPassword", "Passwords do not match");
    isValid = false;
  }

  // Phone Validation
  const phonePattern = /^[0-9]{11}$/;
  if (!phone.match(phonePattern)) {
    showError("phone", "Enter valid 11-digit phone number");
    isValid = false;
  }

  // Gender Validation
  if (!gender) {
    showRadioError("gender", "Select gender");
    isValid = false;
  }

  // Course Validation
  if (course === "") {
    showError("course", "Select a course");
    isValid = false;
  }

  // Message Validation
  if (message.length < 10) {
    showError("message", "Message should be at least 10 characters");
    isValid = false;
  }

  if (isValid) {

    const student = {
      fullName,
      email,
      phone,
      gender: gender.value,
      course,
      hobbies,
      message
    };

    // Store data in array
    students.push(student);

    displayStudents();

    form.reset();
  }
});

function showError(id, message) {
  const input = document.getElementById(id);
  const error = input.nextElementSibling;
  error.innerText = message;
}

function showRadioError(name, message) {
  const group = document.querySelector(`input[name="${name}"]`)
    .parentElement.parentElement.nextElementSibling;

  group.innerText = message;
}

function clearErrors() {
  document.querySelectorAll(".error").forEach(error => {
    error.innerText = "";
  });
}

function displayStudents() {

  studentData.innerHTML = "";

  students.forEach((student, index) => {

    studentData.innerHTML += `
      <div class="student-card">
        <h4>Student ${index + 1}</h4>
        <p><strong>Name:</strong> ${student.fullName}</p>
        <p><strong>Email:</strong> ${student.email}</p>
        <p><strong>Phone:</strong> ${student.phone}</p>
        <p><strong>Gender:</strong> ${student.gender}</p>
        <p><strong>Course:</strong> ${student.course}</p>
        <p><strong>Hobbies:</strong> ${student.hobbies.join(", ")}</p>
        <p><strong>Message:</strong> ${student.message}</p>
      </div>
    `;
  });
}