function registerUser(e) {
  e.preventDefault();

  const user = {
    name: name.value,
    email: email.value,
    plan: plan.value,
    date: new Date().toLocaleString()
  };

  let users = JSON.parse(localStorage.getItem("cashpoint_users")) || [];
  users.push(user);
  localStorage.setItem("cashpoint_users", JSON.stringify(users));

  alert("נרשמת בהצלחה! (דמו)");
  e.target.reset();
}
