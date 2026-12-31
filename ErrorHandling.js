function checkAge(age) {
  try {
    if (age < 18) {
      throw new Error("You must be 18 or older");
    }

    console.log("Registration allowed");
  } catch (error) {
    console.log(error.message);
  }
}

checkAge(20);
