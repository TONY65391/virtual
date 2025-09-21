const header = document.querySelector('header');
const menuBtn = header.querySelector('nav');
const headerImg = header.querySelector('img');
const toTop = document.querySelector('.top');

toTop.addEventListener('click', () => {
    document.documentElement.scrollTop = 0;
});

window.addEventListener('scroll', () => {
    if (window.scrollY > 0){
        header.classList.add('scroll');
        headerImg.src = '/static/images/logo-color-New.png';
        toTop.classList.remove('shrink');
    }else{
        headerImg.src = '/static/images/logo-white-Main.png'; 
        header.classList.remove('scroll'); 
        toTop.classList.add('shrink');
    }
})