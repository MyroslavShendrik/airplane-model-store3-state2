import React, { Component } from 'react';
import css from "./ColorBox.module.css";

export class ColorBox extends Component {
    state = {
        selectedColors: [],  //! масив обраних кольорів
        lastAddedLabel: "",
        lastAddedColor: "",
    };

    isSelected = (label, color) => {
        this.setState((prev) => ({
            lastAddedLabel: label,
            lastAddedColor: color,
            selectedColors: prev.selectedColors.includes(color)
            ? prev.selectedColors
            : [...prev.selectedColors, color]
        }));
    };
    render() {
        const { colorBoxes } = this.props;
        const { lastAddedLabel, lastAddedColor, selectedColors } = this.state;
         console.log("масив обраних кольорів:", selectedColors);
        return (
            <div className={css.colorBoxContainer}>
                <h2 className={css.colorBoxTitle}>Вибір кольорів</h2>
                <p
                    className={css.colorBoxDescription}
                    style={{ backgroundColor: lastAddedColor }}
                >
                    Останній <u>доданий</u> колір:&nbsp;&nbsp;{lastAddedLabel}
                </p>
                <div className={css.colorBox}>
                    {colorBoxes.map(({ label, color }) => (
                        <button
                            key={color}
                            className={css.colorBoxButton}
                            style={{ backgroundColor: color }}
                            onClick={() => this.isSelected(label, color)}
                        >
                            🆓Off
                        </button>
                    ))}
                </div>
                <div>
                    <h2 className={css.colorBoxTitle}>Обрані кольори:</h2>
                    <p className={css.colorBoxDescription}>
                        Кількість обраних кольорів: {selectedColors.length}
                    </p>
                       {/* <p>{selectedColors.join(", ")}</p> */}
                       <div className={css.selectedList}>
                        {selectedColors.map((color) =>{
                            const item = colorBoxes.find((box) => box.color === color)

                            return(
                                <div
                                key={color}
                                className={css.selectedItem}
                                style={{ backgroundColor: color}}
                                >
                                    {item.color}
                                </div>
                            )
                        })}
                       </div>
                </div>
            </div>
        );
    }
}