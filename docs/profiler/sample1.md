---
id: sample1
title: Optimizasyon Örneği 1. Aşama
---
-------------------------------

<a href="/profiler/profiler-demo1" target="_blank" rel="noopener noreferrer"># Optimizasyon Örneği</a>

```js
export default function BeforeApp() {
  const [count, setCount] = useState(0);
  const [inputValue, setInputValue] = useState('');

  const handleButtonClick = () => {
    setCount(count + 1);
  };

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
```


