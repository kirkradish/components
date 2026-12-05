window.onload = function() {
	enableToggler();
}

function enableToggler() {
	const toggleContainer = document.querySelector('.toggler-container');

	toggleContainer.addEventListener('click', () => {
		toggleContainer.classList.toggle('bg-active');
		toggleContainer.firstElementChild.classList.toggle('toggle-on');
	});
}