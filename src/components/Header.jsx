import React, { useState } from "react";

// Header - функціональний компонент.
// Це 1-й елемент сторінки (варіант 10: (10 mod 10) + 1 = 1),
// тому по кліку на ньому міняються кольори фону і тексту.
function Header(props) {
    const [isBlue, setIsBlue] = useState(false);
    const [clicked, setClicked] = useState(false);

    function handleClick() {
        setClicked(true);
        setIsBlue(!isBlue);
    }

    // до першого кліку - без кольорів
    let className = "";
    if (clicked) {
        className = isBlue ? "colors-a" : "colors-b";
    }

    return (
        <h2 className={"clickable " + className} onClick={handleClick}>
            {props.name}
        </h2>
    );
}

export default Header;
