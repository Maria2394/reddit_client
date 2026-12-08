import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { SearchBar } from './searchBar';


test('fetches search results when the user types', async () => {
  const mockResults = [
    { name: 'Pizza Place', city: 'London', country: 'UK' }
  ];

  global.fetch = jest.fn(() =>
    Promise.resolve({
      json: () => Promise.resolve({ data: mockResults })
    })
  );

  const mockSetResults = jest.fn();
  const mockSetSelectedResult = jest.fn();

  render(
    <SearchBar
      setResults={mockSetResults}
      setSelectedResult={mockSetSelectedResult}
    />
  );

  const searchInput = screen.getByPlaceholderText('Type to search...');

  fireEvent.change(searchInput, {
    target: { value: 'Pizza' }
  });

  expect(global.fetch).toHaveBeenCalledWith(
    'https://dishdirectory.com/api/v1/listings?q=Pizza'
  );

  await waitFor(() => {
    expect(mockSetResults).toHaveBeenCalledWith(mockResults);
  });
});

test('clears the selected result when the user types', () => {
  global.fetch = jest.fn(() =>
    Promise.resolve({
      json: () => Promise.resolve({ data: [] })
    })
  );

  const mockSetResults = jest.fn();
  const mockSetSelectedResult = jest.fn();

  render(
    <SearchBar
      setResults={mockSetResults}
      setSelectedResult={mockSetSelectedResult}
    />
  );

  const searchInput = screen.getByPlaceholderText('Type to search...');

  fireEvent.change(searchInput, {
    target: { value: 'Pizza' }
  });

  expect(mockSetSelectedResult).toHaveBeenCalledWith(null);
});

test('does not fetch data when the search input is empty', () => {
  global.fetch = jest.fn();

  render(<SearchBar setResults={jest.fn()} setSelectedResult={jest.fn()} />);

  expect(global.fetch).not.toHaveBeenCalled();
});

test('does not fetch data when the search input contains only spaces', () => {
  global.fetch = jest.fn();

  render(
    <SearchBar
      setResults={jest.fn()}
      setSelectedResult={jest.fn()}
    />
  );

  fireEvent.change(screen.getByPlaceholderText('Type to search...'), {
    target: { value: '   ' }
  });

  expect(global.fetch).not.toHaveBeenCalled();
});