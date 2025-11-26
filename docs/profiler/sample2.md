---
id: sample2
title: Optimizasyon Örneği 2. Aşama
---
-------------------------------

<a href="/profiler/profiler-demo2" target="_blank" rel="noopener noreferrer"># Optimizasyon Örneği 2</a>

```js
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

const FinalApp = () => {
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
      
      <OptimizedChild 
        onButtonClick={handleButtonClick}
        memoizedValue={memoizedValue}
      />
    </div>
  );
};

```

