import React, { Component } from 'react';
import css from "./ColorBox.module.css";

export class ColorBox extends Component {
    state = {
        selectedIndex: [], //! масив індексів обраних елементів
        lastAddedIndex: null, //! ідекс останнього доданого елемента
        // selectedColors: [],  //! масив обраних кольорів
        // lastAddedLabel: "",
        // lastAddedColor: "",
        // lastAddedItem: {},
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
    isSelected = (index) => {
        console.log("index:", index);
        // this.setState((prev) => ({
        //     lastAddedIndex: index,
        //     selectedColors: prev.selectedColors.includes(color)
        //         ? prev.selectedColors.filter((item) => item !== color)
        //         : [...prev.selectedColors, color]
        // }));
        this.setState({
             lastAddedIndex: index,
        })
        this.setState(( prev) => ({
            // lastAddedIndex: index,
            selectedIndex: prev.selectedIndex.includes(index)
            ? prev.selectedIndex.filter((i) => i !== index)
            : [... prev.selectedIndex, index],
        }))
    };
    render() {
        const { colorBoxes } = this.props;
        const { lastAddedIndex, selectedIndex } = this.state;
        // const selectedColors = 
        // const lastAddedItem = colorBoxes[lastAddedIndex];
        console.log("останній доданий елемент:", lastAddedIndex)
        console.log("масив індексів обраних елементів:", selectedIndex )
        // console.log("масив обраних кольорів:", selectedColors);
        return (
            <div className={css.colorBoxContainer}>
                <h2 className={css.colorBoxTitle}>Вибір кольорів</h2>
                <p
                    className={css.colorBoxDescription}
                    // style={{ backgroundColor: lastAddedItem.color }}
                >
                    {/* Останній <u>доданий</u> колір:&nbsp;&nbsp;{lastAddedItem.label} */}
                </p>
                <div className={css.colorBox}>
                    {colorBoxes.map((item, index) => (
                        <button
                            key={item.color}
                            className={css.colorBoxButton}
                            style={{ backgroundColor: item.color }}
                            onClick={() => this.isSelected(index)}
                        >
                            {/* {selectedColors.includes(item.color) ? "✅On" : "🆓Off"} */}
                        </button>
                    ))}
                </div>
                <div>
                    <h2 className={css.colorBoxTitle}>Обрані кольори:</h2>
                    <p className={css.colorBoxDescription}>
                        {/* Кількість обраних кольорів: {selectedColors.length} */}
                    </p>
                    {/* <p>{selectedColors.join(", ")}</p> */}
                    {/* <div className={css.selectedList}>
                        {selectedColors.map((color) => {
                            const item = colorBoxes.find((box) => box.color === color)

                            return (
                                <div
                                    key={color}
                                    className={css.selectedItem}
                                    style={{ backgroundColor: color }}
                                >
                                    {color}
                                </div>
                            )
                        })}
                    </div> */}
                </div>
            </div>
        );
    }
}