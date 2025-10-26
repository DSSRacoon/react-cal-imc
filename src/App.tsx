import React, { useState } from 'react';
import styles from './App.module.css';
import poweredImage from './assets/images/powered.png';
import { levels, calculateImc, Level } from './helpers/imc';
import { GridItem } from './components/GridItem';
import  leftArrowImage from './assets/images/leftarrow.png'

function App() {
  const [ heightField, setHeightField ] = useState<number>(0);
  const [ weightField, setWeightField ] = useState<number>(0);
  const [showItem, setShowItem] = useState<Level | null>(null);
  
  function handleCalculaterButton() {
    if(heightField && weightField){
      setShowItem(calculateImc(heightField, weightField));
      
    }else{
      alert('Digite todos os campos!')
    }
  }

  function handleBackButton() {
    setShowItem(null);
    setHeightField(0);
    setWeightField(0);
  }

  return (
    <div className={styles.main}>
      <header>
        <div className={styles.headerContainer}>
          <img src={poweredImage} alt="PoweredB7web" width={150}/>
        </div>
      </header>

      <div className={styles.container}>
        <div className={styles.leftSide}>
          <h1>Calcule o seu IMC.</h1>
          <p>IMC é a sigla para Índice de massa corpória, parãmetro adotado pela organização mundial de saúde, para calcular o peso ideal de cada pessoa.</p>

          <input
            type="number"
            placeholder="Digite a sua altura. Ex: 1.5 (em metros)"
            value={heightField > 0 ? heightField : ''}
            onChange={ evento => setHeightField(parseFloat(evento.target.value))}
            disabled={showItem ? true : false}
          />
          <input
            type="number"
            placeholder="Digite o seu peso. Ex: 80.3 (em Kg)"
            value={weightField > 0 ? weightField : ''}
            onChange={ evento => setWeightField(parseFloat(evento.target.value))}
            disabled={showItem ? true : false}
          />
          <button onClick={handleCalculaterButton} disabled={showItem ? true : false}>Calcular</button>
        </div>
        <div className={styles.rightSide}>
          {!showItem &&
            <div className={styles.grid}>
                {levels.map( (item, key )=> (
                  <GridItem key="key" item={ item }/>
                ))}
            </div>
          }
          {showItem && 
            <div className={styles.rightBig}>
              <div className={styles.rightArrow} onClick={handleBackButton}>
                <img src={leftArrowImage} alt="" width={25}/>
              </div>
              <GridItem item={showItem}/>
            </div>
          }
        </div>
      </div>
    </div>
  );
}

export default App;
