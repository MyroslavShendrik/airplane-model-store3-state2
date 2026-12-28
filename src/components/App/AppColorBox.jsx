//! Проміжні варіанти
import React, { Component } from 'react';
import { ColorBox } from '@/components/ColorBox/ColorBox-1';
// import { ColorBox } from '@/components/ColorBox/ColorBox-2-with-local-storage';
// import { ColorBox } from '@/components/ColorBox/ColorBox-3-with-local-storage';
//! Фінальний варіант
// import { ColorBox } from '@/components/ColorBox/ColorBox.jsx';


const colorBoxOptions = [
  { label: 'red', color: '#ff0000' },
  { label: 'orange', color: '#ffa500' },
  { label: 'yellow', color: '#ffff00' },
  { label: 'green', color: '#008000' },
  { label: 'lightblue', color: '#add8e6' },
  { label: 'blue', color: '#3131ff' },
  { label: 'violet', color: '#ee82ee' },
];

//! Звичайний (функціональний) компонент 
export class AppColorBox extends Component {
//   state = {
//     selectedColors: [],
//     lastAddedColor: ""
//   };

//   isSelected = (label) => {
// this.setState({
//   lastAddedColor: label ,
// })
//   }
 
  render() {
    return (
      <ColorBox 
      colorBoxes={colorBoxOptions}
      // lastAddedColor={this.state.lastAddedColor}
      // onIsSelected={this.isSelected}
       />
    )
  }
}


//! Перерендер компонентів відбувається у двох випадках:
//! 1.Коли до них приходять нові props
//! 2.Коли змінюється state