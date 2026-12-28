import { StrictMode } from 'react'
import { BrowserRouter } from "react-router-dom";
import { createRoot } from 'react-dom/client'

// import { App } from './components/App/App.jsx'
import { 
  App, 
  AppCounter, 
  AppFiltration1,
  AppFiltration2,
  AppFiltration3,
  AppFiltration4,
  AppColorBox
 } from '@/components/App'


//todo: var.1  Підключення Normalize (npm i normalize.css)
// import 'normalize.css';  //! var.1 підключення тільки Normalize
// import './index1.css'; //! підключення тільки Reset CSS

//todo: var.2  Підключення Normalize (npm i -D postcss-normalize + postcss.config.js)
import './index.css'; //! підключення Normalize і Reset CSS
Microsoft.QuickAction.Bluetooth
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter basename="/airplane-model-store3-state2">
      {/* <App /> */}
      {/* <AppCounter /> */}
      {/* <AppFiltration1 /> */}
      {/* <AppFiltration2 /> */}
      {/* <AppFiltration3 /> */}
      {/* <AppFiltration4 /> */}
      <AppColorBox />
     </BrowserRouter>
  </StrictMode>,
);

