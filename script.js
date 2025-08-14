const calculateBtn = document.getElementById('calculate_btn');
const birthDateInput = document.getElementById('birth-date');
const calculateAgeDiv = document.getElementById('calculate_age');

calculateBtn.addEventListener('click', () => {
  const birthDate = new Date(birthDateInput.value);
  const today = new Date();
  const age = calculateAge(birthDate, today);
  calculateAgeDiv.innerText = `Your Age: ${age.years} years, ${age.months} months, ${age.days} days`;
});

function calculateAge(birthDate, today) {
  let years = today.getFullYear() - birthDate.getFullYear();
  let months = today.getMonth() - birthDate.getMonth();
  let days = today.getDate() - birthDate.getDate();

  if (months < 0) {
    years--;
    months += 12;
  }

  if (days < 0) {
    months--;
    days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
  }

  return { years, months, days };
}