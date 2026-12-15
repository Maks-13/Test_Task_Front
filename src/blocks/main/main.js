document.addEventListener("DOMContentLoaded", function () {
    const buttonCollection = document.querySelectorAll(".tschirt-sizes__container button");
    const buttonTshirtColorCollection = document.querySelectorAll(".main__colors-container button");
    const sizeButtonM = document.querySelector(".tschirt-size__M-button");
    const whitePhotoButton = document.querySelector(".main__white-button");
    const photo = document.querySelector(".article__tshirtPhoto");
    let prevSizeButtonWithColor = sizeButtonM;
    let prevPhotoButtonWithColor = whitePhotoButton;
    const photoSrc = {
        white: "./public/tshirt_white.jpg",
        yellow: "./public/tshirt_yellow.jpg",
        gray: "./public/tshirt_green.jpg"
    };

    for (let i = 0; i < buttonCollection.length; i++) {
        buttonCollection[i].addEventListener("click", changeBorderColor.bind(buttonCollection[i]))
    }

    for (let i = 0; i < buttonTshirtColorCollection.length; i++) {
        buttonTshirtColorCollection[i].addEventListener("click", changePhotoColor.bind(buttonTshirtColorCollection[i]))
    }

    function changeBorderColor() {
        prevSizeButtonWithColor.style = "border-color: #ccc;"
        this.style = "border-color: red; border-width: 2px";
        prevSizeButtonWithColor = this;
    }

    function changePhotoColor() {
        let color = this.dataset.color;
        photo.src = photoSrc[color];
        prevPhotoButtonWithColor.style = "border-color: #ccc;"
        this.style = "border-color: red; border-width: 2px";
        prevPhotoButtonWithColor = this;
    }

});
