window.onload = function() {
  enableCharacterLimit();
}

function enableCharacterLimit() {
  const textBox = document.querySelector('.cl-textbox');
  const limitTag = document.querySelector('.cl-limit-tag');
  const countBox = document.querySelector('.cl-count');
  const limitBox = document.querySelector('.cl-limit');
  let count = 0;
  const limit = Number(limitBox.textContent);
  limitBox.textContent = limit;

  textBox.addEventListener('keyup', () => {
    countBox.textContent = textBox.value.length;

    if (textBox.value.length > limit) {
      countBox.textContent = limit;
      textBox.value = textBox.value.substring(0, limit);
    }
  });
}