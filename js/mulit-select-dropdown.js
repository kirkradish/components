window.onload = function() {
  enableToggler();
};

function enableToggler() {
  const msdParent = document.querySelector('.msd-container');
  const msdHeader = document.querySelector('.msd-header');
  const msdTitle = document.querySelector('.msd-title');
  const msdOriginalTitle = msdTitle.textContent;
  const msdList = document.querySelector('.msd-list');
  const msdTogglerIcon = document.querySelector('.msd-toggle-icon');

  // Toggle dropdown
  msdHeader.addEventListener('click', () => {
    msdParent.classList.toggle('open');
    msdList.classList.toggle('hide');

    msdTogglerIcon.textContent = (msdList.classList.contains('hide')) ? 'expand' : 'collapse';
  });

  // Close dropdown if click outside of dropdown
  document.body.addEventListener('click', (e) => {
    if (!msdHeader.contains(e.target) && !msdList.contains(e.target)) {
      if (!msdList.classList.contains('hide')) {
        msdHeader.click();
      }
    }
  });

  const labels = Array.from(document.getElementsByTagName('label'));
  let selectedOptions = [];

  labels.forEach(label => {
    label.addEventListener('click', (e) => {
      if (e.target.tagName === 'INPUT') return;

      // Populate array to keep track of selections
      const labelText = label.textContent.trim();
      
      if (!selectedOptions.includes(labelText)) {
        selectedOptions.push(labelText);
      } else {
        const editedOptions = selectedOptions.filter(option => option != labelText);
        selectedOptions = editedOptions;
      }

      // Change title to display selections
      switch(true) {
        case selectedOptions.length == 1:
          msdTitle.textContent = selectedOptions[0];
          break;
        case selectedOptions.length > 1:
          msdTitle.textContent = `${selectedOptions.length} selected`
          break
        default:
          msdTitle.textContent = msdOriginalTitle;
          break;
      }
    });
  });
}