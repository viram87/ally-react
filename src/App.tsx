import { useState, useRef, useEffect } from 'react';
import { add } from './stringCalculator';
import './App.css';

const App = () => {
  const [input, setInput] = useState('');
  const [result, setResult] = useState<number | null>(null);
  const [error, setError] = useState('');
  const resultRef = useRef<HTMLDivElement>(null);
  const errorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (result !== null && resultRef.current) {
      resultRef.current.focus();
    }
  }, [result]);

  useEffect(() => {
    if (error && errorRef.current) {
      errorRef.current.focus();
    }
  }, [error]);

  const handleCalculate = () => {
    try {
      setError('');
      setResult(null);
      const sum = add(input);
      setResult(sum);
    } catch (err) {
      setResult(null);
      setError(err instanceof Error ? err.message : 'Invalid input');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && e.ctrlKey) {
      e.preventDefault();
      handleCalculate();
    }
  };

  return (
    <>
      <a href='#main-content' className='skip-link'>
        Skip to main content
      </a>
      <main id='main-content'>
        <img
          src='https://images.unsplash.com/photo-1594352161389-11756265d1b5?q=80&w=2574&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
          alt='Calculator with mathematical symbols and numbers displayed on a dark background'
          width={600}
          height={400}
          className='calculator-image'
        />

        <h1>String Calculator</h1>

        <p className='description'>
          Add numbers separated by commas, newlines, or custom delimiters
        </p>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleCalculate();
        }}
        aria-labelledby='calculator-title'>
        <div className='form-group'>
          <label htmlFor='number-input'>Enter Numbers</label>
          <p id='input-instructions' className='input-instructions'>
            Examples: "1,2,3" or "1\n2\n3" or "//;\n1;2;3"
          </p>
          <textarea
            id='number-input'
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            aria-describedby='input-instructions input-help'
            aria-invalid={!!error}
            aria-errormessage={error ? 'error-message' : undefined}
            aria-required='true'
            rows={5}
          />
          <p id='input-help' className='input-help'>
            Press Ctrl+Enter or click Calculate button
          </p>
        </div>

        <button type='submit' aria-label='Calculate the sum of entered numbers'>
          Calculate
        </button>
      </form>

      {result !== null && (
        <div
          ref={resultRef}
          role='status'
          aria-live='polite'
          aria-atomic='true'
          tabIndex={-1}
          className='result-box'>
          <span aria-label={`Calculation result is ${result}`}>
            Result: <strong>{result}</strong>
          </span>
        </div>
      )}

      {error && (
        <div
          ref={errorRef}
          id='error-message'
          role='alert'
          aria-live='assertive'
          aria-atomic='true'
          tabIndex={-1}
          className='error-box'>
          <span role='img' aria-label='Error' className='error-icon'>
            ⚠️
          </span>
          <strong>Error:</strong> {error}
        </div>
      )}
      </main>
    </>
  );
};

export default App;
