import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'


import Header from "./layout/Hd"
import { Ft } from "./layout/Ft"
import Quick from "./layout/Quick"

import "./style.scss"



createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Header></Header>
    <div className='content'>
      <Quick></Quick>
    </div>
    <Ft></Ft>
  </StrictMode>,
)
