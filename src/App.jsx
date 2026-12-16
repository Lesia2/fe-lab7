import React from "react";

import Header from "./components/Header";
import Content from "./components/Content";
import Image from "./components/Image";
import GoodsCard from "./components/GoodsCard";

// дані для галереї товарів (завдання 2)
const goods = [
    { id: 1, title: "Яблуко", price: 15, photo: "goods/apple.svg" },
    { id: 2, title: "Груша", price: 20, photo: "goods/pear.svg" },
    { id: 3, title: "Апельсин", price: 32, photo: "goods/orange.svg" },
    { id: 4, title: "Лимон", price: 28, photo: "goods/lemon.svg" },
    { id: 5, title: "Слива", price: 25, photo: "goods/plum.svg" },
    { id: 6, title: "Вишня", price: 40, photo: "goods/cherry.svg" }
];

function App() {
    return (
        <div className="app">
            <h3>Завдання 1</h3>
            <Header name="Довгань Леся Олександрівна" />
            <Content />
            <Image src="kyiv.jpg" link="https://kyivcity.gov.ua" />

            <h3>Завдання 2</h3>
            <div className="gallery">
                {goods.map((item) => (
                    <GoodsCard
                        key={item.id}
                        title={item.title}
                        price={item.price}
                        photo={item.photo}
                    />
                ))}
            </div>
        </div>
    );
}

export default App;я
