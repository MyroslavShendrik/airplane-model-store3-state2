import React, { Component } from 'react';
import css from "./ColorBox.module.css";

//! Компонент-клас
export class ColorBox extends Component {
  state = {
    lastAddedColor: ""
  };

  isSelected = (label) => {
this.setState({
  lastAddedColor: label ,
})
  }
    render() {
        const {
            colorBoxes
        } = this.props
        // console.log("colorBoxes:", colorBoxes);
        return (
            <>
                {/*//! Блок вибору кольорів */}
                <div className={css.colorBoxContainer}>
                     <h2 className={css.colorBoxTitle}>Вибір кольорів</h2>
                    <p className={css.colorBoxDescription}>Останній <u>доданий</u> колір:&nbsp;&nbsp;{this.state.lastAddedColor}</p>
                    <div className={css.colorBox}>
                        {colorBoxes.map((item) => {
                            return (
                                <button
                                key={item.label}
                                    className={css.colorBoxButton}
                                    style={{ backgroundColor: item.color }}
                                    onClick={() => this.isSelected(item.label)}
                                >
                                    🆓Off
                                </button>
                            )
                        })}
                    </div>
                   

                </div>
            </>
        );
    }
};