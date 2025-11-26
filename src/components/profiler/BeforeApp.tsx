import React, { useState } from 'react';

// Problem 1: Bu bileşen her parent render olduğunda yeniden render oluyor.
// Çünkü 'callback' ve 'memoizedValue' her zaman yeni referanslar.
const UnoptimizedChild = ({ onButtonClick, memoizedValue }:{onButtonClick:any, memoizedValue:number}) => {
  console.log('UnoptimizedChild render oldu!');
  return (
    <div style={{ padding: '20px', border: '1px solid red' }}>
      <h4>Sorunlu Çocuk Bileşen</h4>
      <p>Memoized Değer: {memoizedValue}</p>
      <button onClick={onButtonClick}>Parent'ı Güncelle</button>
    </div>
  );
};

export default function BeforeApp() {
  const [count, setCount] = useState(0);
  const [inputValue, setInputValue] = useState('');

  // Problem 2: Her render'da yeni bir fonksiyon oluşturuluyor.
  const handleButtonClick = () => {
    setCount(count + 1);
  };

  // Problem 3: Her render'da pahalı bir hesaplama yeniden yapılıyor.
  const calculateExpensiveValue = (input:number) => {
    console.log('Pahalı hesaplama çalıştı...');
    let result = 0;
    for (let i = 0; i < 100000000; i++) {
      result += i;
    }
    return result + input;
  };
  const memoizedValue = calculateExpensiveValue(inputValue.length);

  return (
    <div style={{ textAlign: 'center', padding: '50px' }}>
      <h1>React Profiler Örneği</h1>
      
      <div style={{ marginBottom: '20px' }}>
        <p>Sayaç: {count}</p>
        <p>Input Değeri: {inputValue}</p>
      </div>

      <input
        type="text"
        placeholder="Yazmaya başla..."
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        style={{ padding: '8px', fontSize: '16px' }}
      />
      
      <hr style={{ margin: '30px 0' }} />
      
      <UnoptimizedChild 
        onButtonClick={handleButtonClick}
        memoizedValue={memoizedValue}
      />
    </div>
  );
};