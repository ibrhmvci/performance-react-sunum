import React, { useState, useMemo, useCallback, Profiler } from 'react';

const OptimizedChild = React.memo(({ onButtonClick, memoizedValue }:{onButtonClick:any, memoizedValue:number}) => {
  console.log('OptimizedChild render oldu!');
  return (
    <div style={{ padding: '20px', border: '1px solid green' }}>
      <h4>Optimize Edilmiş Çocuk Bileşen</h4>
      <p>Memoized Değer: {memoizedValue}</p>
      <button onClick={onButtonClick}>Parent'ı Güncelle</button>
    </div>
  );
});

const ProfilerSample = () => {
  const [count, setCount] = useState(0);
  const [inputValue, setInputValue] = useState('');

  const handleButtonClick = useCallback(() => {
    setCount(prevCount => prevCount + 1);
  }, []);

  const memoizedValue = useMemo(() => {
    console.log('Pahalı hesaplama çalıştı...');
    let result = 0;
    for (let i = 0; i < 100000000; i++) {
      result += i;
    }
    return result + inputValue.length;
  }, [inputValue.length]);

    // Profiler için callback fonksiyonu
const onRenderCallback = (
  id:any, // "OptimizedChild" profilerinin id'si
  phase:any, // "mount" veya "update"
  actualDuration:any, // Son render süresi
  baseDuration:any, // Memoization olmadan varsayılan render süresi
  startTime:any,
  commitTime:any
) => {
  console.log(`Profiler Log: id: ${id}, phase: ${phase}, actualDuration: ${actualDuration.toFixed(2)}ms`);
};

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
      <Profiler id="optimizedChild" onRender={onRenderCallback}>
        <OptimizedChild 
        onButtonClick={handleButtonClick}
        memoizedValue={memoizedValue}
      />
      </Profiler>
      
      
    </div>
  );
};

export default ProfilerSample;