import React, { Component } from 'react';
import css from "./ColorBox.module.css";

export class ColorBox extends Component {
    state = {
        // selectedIndex: [], //! масив індексів обраних елементів
        selectedIndex: JSON.parse(localStorage.getItem("selectedIdx")) || [], //! масив індексів обраних елементів
        lastAddedIndex: null, //! ідекс останнього доданого елемента

    };

    //! 2.localStorage - Створення запису в localStorage під час першого запуску якщо його немає
    componentDidMount() {
        const saved = localStorage.getItem("selectedIdx");
        if (!saved) {
            localStorage.setItem("selectedIdx", JSON.stringify([]));
        }
    };
    //! 3.localStorage - Оновлення(синхронізація) localStorage при кожній зміні selectedButtonsIdx
    componentDidUpdate(prevProps, prevState) {
        if (prevState.selectedIndex !== this.state.selectedIndex) {
            localStorage.setItem(
                "selectedIdx",
                JSON.stringify(this.state.selectedIndex)
            );
        }
    };



    isSelected = (index) => {
        console.log("index:", index);

        this.setState((prev) => ({
            lastAddedIndex: index,
            selectedIndex: prev.selectedIndex.includes(index)
                ? prev.selectedIndex.filter((i) => i !== index)
                : [...prev.selectedIndex, index],
        }))
    };
    render() {
        const { colorBoxes } = this.props;
        const { lastAddedIndex, selectedIndex } = this.state;

        const selectedColors = selectedIndex.map((index) => colorBoxes[index])
        const lastAddedItem = colorBoxes[lastAddedIndex]

        console.log("останній доданий елемент:", lastAddedIndex)
        console.log("масив індексів обраних елементів:", selectedIndex)
        console.log("масив обраних кольорів:", selectedColors);
        return (
            <div className={css.colorBoxContainer}>
                <h2 className={css.colorBoxTitle}>Вибір кольорів</h2>
                <p
                    className={css.colorBoxDescription}
                    style={{ backgroundColor: lastAddedItem?.color }}
                >
                    Останній <u>доданий</u> колір:&nbsp;&nbsp;{lastAddedItem?.label}
                </p>
                <div className={css.colorBox}>
                    {colorBoxes.map((item, index) => (
                        <button
                            key={item.color}
                            className={css.colorBoxButton}
                            style={{ backgroundColor: item.color }}
                            onClick={() => this.isSelected(index)}
                        >
                            {selectedIndex.includes(index) ? "✅On" : "🆓Off"}
                        </button>
                    ))}
                </div>
                <div>
                    <h2 className={css.colorBoxTitle}>Обрані кольори:</h2>
                    <p className={css.colorBoxDescription}>
                        Кількість обраних кольорів: {selectedColors.length}
                    </p>
                    <div className={css.selectedList}>
                        {selectedColors.map((item) => {
                            return (
                                <div
                                    key={item.color}
                                    className={css.selectedItem}
                                    style={{ backgroundColor: item.color }}
                                >
                                    {item.label}
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>
        );
    }
}