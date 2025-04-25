document.addEventListener("DOMContentLoaded", function () {
    const mobileSideHeader = document.querySelector('#mobileSideHeader');
    const mobileBoxWithSideHeader = document.querySelector('#mobileBoxWithSideHeader');
    const cross = document.querySelector('#cross');
    const body = document.querySelector('#body');
    const searchLogo = document.querySelector('.header__searchIcon');

    const hideLeftTab = () => {
        mobileSideHeader.style = 'left: -50%; transition: 1s ease-out;';
        setTimeout(() => {
            body.style = 'overflow: auto';
        }, 1000);
    };

    const showLeftTab = () => {
        mobileSideHeader.style = 'left: 0; transition: 1s ease-out;';
        body.style = 'overflow: hidden';
    };
    cross.addEventListener('click', hideLeftTab);
    searchLogo.addEventListener('click', showLeftTab)
    mobileBoxWithSideHeader.addEventListener('click', showLeftTab);

});