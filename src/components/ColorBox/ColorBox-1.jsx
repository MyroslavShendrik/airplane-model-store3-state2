import React, { Component } from 'react';
import css from "./ColorBox.module.css";

export class ColorBox extends Component {
    state = {
        selectedIndex:[],
        lastAddedIndex:null,
        selectedColors: [],  //! масив обраних кольорів
        // lastAddedLabel: "",
        // lastAddedColor: "",
        lastAddedItem:{},
    };

    // isSelected = (label, color) => {
    //     this.setState({
    //         lastAddedLabel: label,
    //         lastAddedColor: color,
    //         selectedColors: this.state.selectedColors.includes(color)
    //         ? this.state.selectedColors.filter((item) => item !== color)
    //         : [...this.state.selectedColors, color]
    //     });
    // };
         isSelected = ({label, color}) => {
         this.setState((prev) => ({
             lastAddedItem: {label, color},
             selectedColors: prev.selectedColors.includes(color)
             ? prev.selectedColors.filter((item) => item !== color)
             : [...prev.selectedColors, color]
         }));
     };
    render() {
        const { colorBoxes } = this.props;
        const { lastAddedItem, selectedColors } = this.state;
         console.log("масив обраних кольорів:", selectedColors);
         console.log("останній доданий елемент:", lastAddedItem)
        return (
            <div className={css.colorBoxContainer}>
                <h2 className={css.colorBoxTitle}>Вибір кольорів</h2>
                <p
                    className={css.colorBoxDescription}
                    style={{ backgroundColor: lastAddedItem.color }}
                >
                    Останній <u>доданий</u> колір:&nbsp;&nbsp;{lastAddedItem.label}
                </p>
                <div className={css.colorBox}>
                    {colorBoxes.map(( item ) => (
                        <button
                            key={item.color}
                            className={css.colorBoxButton}
                            style={{ backgroundColor: item.color }}
                            onClick={() => this.isSelected(item)}
                        >
                            {selectedColors.includes(item.color) ? "✅On" : "🆓Off"}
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
                                    {color}
                                </div>
                            )
                        })}
                       </div>
                </div>
            </div>
        );
    }
}