import React, { useState } from "react";

// Image - функціональний компонент.
// Зберігає в state список картинок (кожна зі своєю шириною)
// і має 4 кнопки: додати, збільшити, зменшити, видалити.
function Image(props) {
    const step = 50;
    const [images, setImages] = useState([{ id: 1, width: 600 }]);

    function addImage() {
        setImages([...images, { id: Date.now(), width: 600 }]);
    }

    // змінює ширину останньої картинки
    function resizeLast(delta) {
        if (images.length === 0) return;
        const copy = [...images];
        const last = copy[copy.length - 1];
        const newWidth = last.width + delta;
        if (newWidth < step) return;
        copy[copy.length - 1] = { ...last, width: newWidth };
        setImages(copy);
    }

    function deleteImage() {
        setImages(images.slice(0, -1));
    }

    return (
        <div>
            {images.map((img) => (
                <a key={img.id} href={props.link} target="_blank" rel="noreferrer">
                    <img
                        className="city"
                        src={props.src}
                        alt="Фото міста"
                        width={img.width}
                    />
                </a>
            ))}

            <div className="buttons">
                <button onClick={addImage}>Додати</button>
                <button onClick={() => resizeLast(step)}>Збільшити</button>
                <button onClick={() => resizeLast(-step)}>Зменшити</button>
                <button onClick={deleteImage}>Видалити</button>
            </div>
        </div>
    );
}

export default Image;
