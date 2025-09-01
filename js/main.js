const burgerBtn = document.querySelector('.burger__btn');
const menu = document.querySelector('.nav');

burgerBtn.addEventListener('click', () => {
	menu.classList.toggle('active__menu');
	document.body.classList.toggle('no-scroll');
});
