import React from "react";

// Content - класовий компонент.
// Перший абзац - це 2-й елемент сторінки, він теж міняє кольори по кліку.
class Content extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            clicked: false,
            isGreen: false
        };
        this.handleClick = this.handleClick.bind(this);
    }

    handleClick() {
        this.setState({
            clicked: true,
            isGreen: !this.state.isGreen
        });
    }

    render() {
        let className = "";
        if (this.state.clicked) {
            className = this.state.isGreen ? "colors-b" : "colors-a";
        }

        return (
            <div>
                <p className={"clickable " + className} onClick={this.handleClick}>
                    Я народилася 15.08.2007 у місті Звенигородці.
                </p>

                <p>
                    Закінчила Звенигородський опорний ЗЗСО ім. Т. Шевченка у 2024 році.
                    Зараз навчаюсь у КПІ ім. Ігоря Сікорського на кафедрі
                    обчислювальної техніки, група ІМ-43.
                </p>

                <h3>Мої хобі:</h3>
                <ul>
                    <li>Малювання</li>
                    <li>Читання книг</li>
                    <li>Спорт</li>
                </ul>

                <h3>Улюблені фільми та серіали</h3>
                <ol>
                    <li>Один вдома</li>
                    <li>Однокласники</li>
                    <li>Високий потенціал</li>
                </ol>

                <h3>Улюблене місто</h3>
                <p>
                    Моє улюблене місто — Київ, столиця України.<br />
                    Мені подобається гуляти Андріївським узвозом і Подолом, а ще
                    дивитися на Дніпро з пішохідного мосту.<br />
                    Найкрасивіший Київ навесні, коли цвітуть каштани, і восени,
                    коли в парках золоте листя.
                </p>
            </div>
        );
    }
}

export default Content;
