import React from 'react';
import { render, screen } from '@testing-library/react';

jest.mock('framer-motion', () => jest.requireActual('./__mocks__/framer-motion'));

import App from './App';

test('affiche la marque principale', () => {
  render(<App />);
  expect(screen.getAllByText('MINDBLOC').length).toBeGreaterThanOrEqual(1);
});
