document.getElementById('settingsForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const squareWidth = document.getElementById('squareWidth').value;
  const columns = document.getElementById('columns').value;
  const spacing = document.getElementById('spacing').value;
  localStorage.setItem('squareWidth', squareWidth);
  localStorage.setItem('columns', columns);
  localStorage.setItem('spacing', spacing);
  alert('Settings saved!');
});
