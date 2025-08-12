const colorPicker = document.getElementById('colorPicker');
const colorDisplay = document.getElementById('colorDisplay');
const hexValue = document.getElementById('hexValue');

colorPicker.addEventListener('input', () => {
  const color = colorPicker.value;
  colorDisplay.style.backgroundColor = color;
  hexValue.textContent = color;
});

function copyHex() {
  const color = hexValue.textContent;
  navigator.clipboard.writeText(color).then(() => {
    alert(`Copied ${color} to clipboard!`);
  });
}
