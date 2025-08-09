const colorRadios = document.querySelectorAll('input[name="color"]');

colorRadios.forEach(radio => {
  radio.addEventListener('change', (event) => {
    document.body.style.backgroundColor = event.target.value;
  });
});

document.body.style.backgroundColor = document.querySelector('input[name="color"]:checked').value;

const nameInput = document.querySelector('#name-input');
const nameOutput = document.querySelector('#name-output');

nameInput.addEventListener('input', () => {
  const name = nameInput.value.trim();
  nameOutput.textContent = name !== '' ? name : 'незнайомець';
});

const validationInput = document.querySelector('#validation-input');

validationInput.addEventListener('blur', () => {
  const requiredLength = Number(validationInput.dataset.length);
  const inputLength = validationInput.value.trim().length;

  validationInput.classList.remove('valid', 'invalid');

  if (inputLength === requiredLength) {
    validationInput.classList.add('valid');
  } else {
    validationInput.classList.add('invalid');
  }
});

const fontSizeControl = document.querySelector('#font-size-control');
const textSpan = document.querySelector('#text');

textSpan.style.fontSize = `${fontSizeControl.value}px`;

fontSizeControl.addEventListener('input', () => {
  textSpan.style.fontSize = `${fontSizeControl.value}px`;
});
