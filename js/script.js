function calculateFactorial() {
  const input = document.getElementById('numberInput').value;
  const output = document.getElementById('output');

  if (input === "" || input < 0) {
    output.textContent = "Please enter a valid non-negative number.";
    return;
  }

  let factorial = 1;
  for (let i = 1; i <= input; i++) {
    factorial *= i;
  }

  output.textContent = `${input}! = ${factorial}`;
}

document.querySelectorAll('[data-bs-theme-value]').forEach(btn => {
  btn.addEventListener('click', () => {
    const theme = btn.getAttribute('data-bs-theme-value');
    if (theme === 'dark') {
      document.body.classList.remove('light-mode');
    } else {
      document.body.classList.add('light-mode');
    }
  });
});
