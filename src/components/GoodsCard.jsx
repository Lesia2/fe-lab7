import React from "react";

// Картка товару. Усі дані приходять через props.
function GoodsCard(props) {
    return (
        <div className="card">
            <img src={props.photo} alt={props.title} />
            <h4>{props.title}</h4>
            <p>Ціна: {props.price} грн</p>
        </div>
    );
}

export default GoodsCard;
