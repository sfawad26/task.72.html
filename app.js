let password = prompt("Enter your password:");

let hasUppercase = 'A-Z'
let hasNumber = '0-9'
if (password.length >= 8 && hasUppercase && hasNumber) {
  console.log("Strong password");
} else if (password.length >= 8 && (hasUppercase || hasNumber)) {
  console.log("Weak password");
} else {
  console.log("Password too short");
}