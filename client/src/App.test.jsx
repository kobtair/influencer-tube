import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import App from './App';
import { AuthContextProvider } from './contexts/AuthContext';

describe('App routing', () => {
  it('renders the not-found page for an unknown route', () => {
    render(
      <AuthContextProvider>
        <MemoryRouter initialEntries={['/not-a-real-route']}>
          <App />
        </MemoryRouter>
      </AuthContextProvider>
    );
    expect(screen.getByRole('heading', { name: 'ERROR 404' })).toBeInTheDocument();
  });
});
