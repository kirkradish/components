console.log('kirk was here');

const msdHeader = document.querySelector('.msd-header');
const msdDropdown = document.querySelector('.msd-dropdown');

msdHeader.addEventListener('click', () => {
  if (msdDropdown.classList.contains('hide')) {
    msdDropdown.classList.remove('hide');
    msdDropdown.classList.add('show');
  } else {
    msdDropdown.classList.remove('show');
    msdDropdown.classList.add('hide');
  }
})