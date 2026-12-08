
import { render, screen } from '@testing-library/react';
import { SearchResult } from './searchResult';

test('displays the restaurant details', () => {
  const mockResult = {
    name: 'Pizza Place',
    city: 'London',
    country: 'United Kingdom',
    categories: [
      { name: 'Pizza' },
      { name: 'Italian' }
    ]
  };

  render(<SearchResult result={mockResult} />);

  expect(screen.getByRole('heading', { name: 'Pizza Place' })).toBeInTheDocument();
  expect(screen.getByText('City: London')).toBeInTheDocument();
  expect(screen.getByText('Country: United Kingdom')).toBeInTheDocument();
  expect(screen.getByText('Category: Pizza, Italian')).toBeInTheDocument();
});


test('displays a single category correctly', () => {
  const mockResult = {
    name: 'Burger House',
    city: 'Bristol',
    country: 'United Kingdom',
    categories: [
      { name: 'Burgers' }
    ]
  };

  render(<SearchResult result={mockResult} />);

  expect(screen.getByText('Category: Burgers')).toBeInTheDocument();
});

test('displays restaurant details when categories are empty', () => {
  const mockResult = {
    name: 'Pizza Place',
    city: 'London',
    country: 'UK',
    categories: []
  };

  render(<SearchResult result={mockResult} />);

  expect(screen.getByText('Pizza Place')).toBeInTheDocument();
  expect(screen.getByText(/City:\s*London/)).toBeInTheDocument();
  expect(screen.getByText(/Country:\s*UK/)).toBeInTheDocument();
});

test('displays restaurant details when categories are missing', () => {
  const mockResult = {
    name: 'Pizza Place',
    city: 'London',
    country: 'UK'
  };

  render(<SearchResult result={mockResult} />);

  expect(screen.getByText('Pizza Place')).toBeInTheDocument();
  expect(screen.getByText(/City:\s*London/)).toBeInTheDocument();
  expect(screen.getByText(/Country:\s*UK/)).toBeInTheDocument();
  expect(screen.getByText(/Category:/)).toBeInTheDocument();
});