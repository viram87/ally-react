import { useState, useRef, useEffect } from 'react';
import { add } from './stringCalculator';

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
      {/* Skip link for keyboard navigation - WCAG 2.4.1 */}
      <a
        href='#main-content'
        style={{
          position: 'absolute',
          left: '-9999px',
          zIndex: 999,
          padding: '1rem',
          backgroundColor: '#000000',
          color: '#ffffff',
          textDecoration: 'none',
          fontWeight: 'bold',
        }}
        onFocus={(e) => {
          e.currentTarget.style.left = '0';
          e.currentTarget.style.top = '0';
        }}
        onBlur={(e) => {
          e.currentTarget.style.left = '-9999px';
        }}>
        Skip to main content
      </a>

      <main
        id='main-content'
        style={{
          padding: '2rem',
          maxWidth: '800px',
          margin: '0 auto',
          backgroundColor: '#ffffff',
          color: '#000000',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}>
        <img
        src='https://images.unsplash.com/photo-1594352161389-11756265d1b5?q=80&w=2574&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
        alt='Calculator with mathematical symbols and numbers displayed on a dark background'
        width={600}
        height={400}
        style={{ maxWidth: '100%', height: 'auto', borderRadius: '8px' }}
      />

      <h1 style={{ fontSize: '2rem', marginTop: '1.5rem', marginBottom: '0.5rem' }}>
        String Calculator
      </h1>

      <p style={{ fontSize: '1rem', marginBottom: '1.5rem', color: '#333333' }}>
        Add numbers separated by commas, newlines, or custom delimiters
      </p>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleCalculate();
        }}
        aria-labelledby='calculator-title'>
        <div style={{ marginBottom: '1rem' }}>
          <label
            htmlFor='number-input'
            style={{
              display: 'block',
              marginBottom: '0.5rem',
              fontWeight: '600',
              fontSize: '1.1rem',
              color: '#000000',
            }}>
            Enter Numbers
          </label>
          <p
            id='input-instructions'
            style={{
              fontSize: '0.9rem',
              color: '#333333',
              marginBottom: '0.5rem',
            }}>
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
            style={{
              width: '100%',
              padding: '0.75rem',
              fontSize: '1rem',
              border: error ? '2px solid #d32f2f' : '2px solid #000000',
              borderRadius: '4px',
              color: '#000000',
              backgroundColor: '#ffffff',
              fontFamily: 'monospace',
              boxSizing: 'border-box',
              outline: 'none',
            }}
            onFocus={(e) => {
              e.target.style.outline = '3px solid #0066cc';
              e.target.style.outlineOffset = '2px';
            }}
            onBlur={(e) => {
              e.target.style.outline = 'none';
            }}
          />
          <p
            id='input-help'
            style={{
              fontSize: '0.85rem',
              color: '#555555',
              marginTop: '0.5rem',
            }}>
            Press Ctrl+Enter or click Calculate button
          </p>
        </div>

        <button
          type='submit'
          style={{
            padding: '0.75rem 2rem',
            fontSize: '1.1rem',
            fontWeight: '600',
            backgroundColor: '#0066cc',
            color: '#ffffff',
            border: '2px solid #0066cc',
            borderRadius: '4px',
            cursor: 'pointer',
            transition: 'all 0.2s',
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.backgroundColor = '#0052a3';
            e.currentTarget.style.borderColor = '#0052a3';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.backgroundColor = '#0066cc';
            e.currentTarget.style.borderColor = '#0066cc';
          }}
          onFocus={(e) => {
            e.currentTarget.style.outline = '3px solid #ffa500';
            e.currentTarget.style.outlineOffset = '2px';
          }}
          onBlur={(e) => {
            e.currentTarget.style.outline = 'none';
          }}
          aria-label='Calculate the sum of entered numbers'>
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
          style={{
            marginTop: '1.5rem',
            padding: '1rem',
            backgroundColor: '#e8f5e9',
            border: '2px solid #2e7d32',
            borderRadius: '4px',
            fontSize: '1.2rem',
            fontWeight: '600',
            color: '#1b5e20',
            outline: 'none',
          }}>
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
          style={{
            marginTop: '1.5rem',
            padding: '1rem',
            backgroundColor: '#ffebee',
            border: '2px solid #c62828',
            borderRadius: '4px',
            fontSize: '1.1rem',
            fontWeight: '600',
            color: '#b71c1c',
            outline: 'none',
          }}>
          <span role='img' aria-label='Error'>
            ⚠️
          </span>{' '}
          <strong>Error:</strong> {error}
        </div>
      )}
      </main>
    </>
  );
};

export default App;
