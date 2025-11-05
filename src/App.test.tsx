import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

describe('App Component', () => {
  describe('Rendering', () => {
    it('renders main heading', () => {
      render(<App />);
      expect(screen.getByRole('heading', { name: /string calculator/i })).toBeInTheDocument();
    });

    it('renders calculator image with alt text', () => {
      render(<App />);
      const image = screen.getByRole('img');
      expect(image).toHaveAttribute('alt', expect.stringContaining('Calculator'));
    });

    it('renders input textarea with label', () => {
      render(<App />);
      expect(screen.getByLabelText(/enter numbers/i)).toBeInTheDocument();
    });

    it('renders calculate button', () => {
      render(<App />);
      expect(screen.getByRole('button', { name: /calculate/i })).toBeInTheDocument();
    });

    it('renders skip link for accessibility', () => {
      render(<App />);
      expect(screen.getByText(/skip to main content/i)).toBeInTheDocument();
    });
  });

  describe('Functionality', () => {
    it('calculates sum of comma-separated numbers', async () => {
      const user = userEvent.setup();
      render(<App />);

      const input = screen.getByLabelText(/enter numbers/i);
      const button = screen.getByRole('button', { name: /calculate/i });

      await user.type(input, '1,2,3');
      await user.click(button);

      await waitFor(() => {
        expect(screen.getByText(/result:/i)).toBeInTheDocument();
        expect(screen.getByText(/6/)).toBeInTheDocument();
      });
    });

    it('handles newline delimiters', async () => {
      const user = userEvent.setup();
      render(<App />);

      const input = screen.getByLabelText(/enter numbers/i);
      const button = screen.getByRole('button', { name: /calculate/i });

      await user.type(input, '1{enter}2,3');
      await user.click(button);

      await waitFor(() => {
        expect(screen.getByText(/6/)).toBeInTheDocument();
      });
    });

    it('displays error for negative numbers', async () => {
      const user = userEvent.setup();
      render(<App />);

      const input = screen.getByLabelText(/enter numbers/i);
      const button = screen.getByRole('button', { name: /calculate/i });

      await user.type(input, '1,-2,3');
      await user.click(button);

      await waitFor(() => {
        expect(screen.getByRole('alert')).toBeInTheDocument();
        expect(screen.getByText(/negative numbers not allowed/i)).toBeInTheDocument();
      });
    });

    it('handles empty input', async () => {
      const user = userEvent.setup();
      render(<App />);

      const button = screen.getByRole('button', { name: /calculate/i });
      await user.click(button);

      await waitFor(() => {
        expect(screen.getByText(/result:/i)).toBeInTheDocument();
        expect(screen.getByText(/0/)).toBeInTheDocument();
      });
    });

    it('supports keyboard shortcut Ctrl+Enter', async () => {
      render(<App />);

      const input = screen.getByLabelText(/enter numbers/i);
      fireEvent.change(input, { target: { value: '5,10' } });
      fireEvent.keyDown(input, { key: 'Enter', ctrlKey: true });

      await waitFor(() => {
        expect(screen.getByText(/15/)).toBeInTheDocument();
      });
    });
  });

  describe('Accessibility', () => {
    it('has proper ARIA labels on input', () => {
      render(<App />);
      const input = screen.getByLabelText(/enter numbers/i);

      expect(input).toHaveAttribute('aria-describedby');
      expect(input).toHaveAttribute('aria-required', 'true');
    });

    it('marks input as invalid when error occurs', async () => {
      const user = userEvent.setup();
      render(<App />);

      const input = screen.getByLabelText(/enter numbers/i);
      const button = screen.getByRole('button', { name: /calculate/i });

      await user.type(input, '-5');
      await user.click(button);

      await waitFor(() => {
        expect(input).toHaveAttribute('aria-invalid', 'true');
      });
    });

    it('announces results with ARIA live region', async () => {
      const user = userEvent.setup();
      render(<App />);

      const input = screen.getByLabelText(/enter numbers/i);
      const button = screen.getByRole('button', { name: /calculate/i });

      await user.type(input, '10,20');
      await user.click(button);

      await waitFor(() => {
        const status = screen.getByRole('status');
        expect(status).toHaveAttribute('aria-live', 'polite');
      });
    });

    it('announces errors with ARIA alert', async () => {
      const user = userEvent.setup();
      render(<App />);

      const input = screen.getByLabelText(/enter numbers/i);
      const button = screen.getByRole('button', { name: /calculate/i });

      await user.type(input, '-1');
      await user.click(button);

      await waitFor(() => {
        const alert = screen.getByRole('alert');
        expect(alert).toHaveAttribute('aria-live', 'assertive');
      });
    });
  });
});

