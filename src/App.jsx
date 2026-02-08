import { useState } from 'react'
import styles from './app.module.css'
import styled from 'styled-components';

const Div = styled.div`
    text-align: center;
`;

function App() {
  //состояние для текущего значения
  const [value, setValue] = useState('');


  return (
    <>
      <h1 className={styles['blue']}>Шаблон для разработки</h1>
      {/* <i className="fa fa-camera-retro"></i> */}
    </>
  )
}

export default App
