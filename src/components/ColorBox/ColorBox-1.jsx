import React, { Component } from 'react';
import css from "./ColorBox.module.css";

export class ColorBox extends Component {
  state = {
    lastAddedLabel: "",
    lastAddedColor: "",
  };

  isSelected = (label, color) => {
    this.setState({
      lastAddedLabel: label,
      lastAddedColor: color,
    });
  };

  render() {
    const { colorBoxes } = this.props;
    const { lastAddedLabel, lastAddedColor } = this.state;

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
          {colorBoxes.map(({label, color}) => (
            <button
              key={item.label}
              className={css.colorBoxButton}
              style={{ backgroundColor: color }}
              onClick={() => this.isSelected(label, color)}
            >
              🆓Off
            </button>
          ))}
        </div>
      </div>
    );
  }
}