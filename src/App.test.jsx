import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import App from './App';

afterEach(() => {
  jest.restoreAllMocks();
});

test('renders the search input', () => {
  render(<App />);

  expect(screen.getByPlaceholderText('Type to search...')).toBeInTheDocument();
});


test('displays restaurant results after searching', async () => {
  const mockResults = [
    {
      slug: 'pizza-place',
      name: 'Pizza Place',
      city: 'London',
      country: 'United Kingdom',
      categories: [{ name: 'Pizza' }]
    }
  ];

  global.fetch = jest.fn(() =>
    Promise.resolve({
      json: () => Promise.resolve({ data: mockResults })
    })
  );

  render(<App />);

  const searchInput = screen.getByPlaceholderText('Type to search...');

  fireEvent.change(searchInput, {
    target: { value: 'Pizza' }
  });

  expect(await screen.findByText('Pizza Place')).toBeInTheDocument();
});


test('displays restaurant details when a result is clicked', async () => {
  const mockResults = [
    {
      slug: 'pizza-place',
      name: 'Pizza Place',
      city: 'London',
      country: 'United Kingdom',
      categories: [{ name: 'Pizza' }]
    }
  ];

  global.fetch = jest.fn(() =>
    Promise.resolve({
      json: () => Promise.resolve({ data: mockResults })
    })
  );

  render(<App />);

  fireEvent.change(screen.getByPlaceholderText('Type to search...'), {
    target: { value: 'Pizza' }
  });

  const restaurant = await screen.findByText('Pizza Place');

  fireEvent.click(restaurant);

  expect(screen.getByText('City: London')).toBeInTheDocument();
  expect(screen.getByText('Country: United Kingdom')).toBeInTheDocument();
  expect(screen.getByText('Category: Pizza')).toBeInTheDocument();
});



test('does not display restaurant results when the API returns an empty array', async () => {
  global.fetch = jest.fn(() =>
    Promise.resolve({
      json: () => Promise.resolve({ data: [] })
    })
  );

  render(<App />);

  fireEvent.change(screen.getByPlaceholderText('Type to search...'), {
    target: { value: 'Pizza' }
  });

  await waitFor(() => {
    expect(screen.queryByText('Pizza Place')).not.toBeInTheDocument();
  });
  expect(global.fetch).toHaveBeenCalledTimes(1);
});


test('handles an API request failure', async () => {
  const mockError = new Error('Network error');

  global.fetch = jest.fn(() => Promise.reject(mockError));

  const consoleLog = jest.spyOn(console, 'log').mockImplementation(() => {});

  render(<App />);

  fireEvent.change(screen.getByPlaceholderText('Type to search...'), {
    target: { value: 'Pizza' }
  });

  await waitFor(() => {
    expect(consoleLog).toHaveBeenCalledWith(
      'Error fetching data:',
      mockError
    );
  });

  consoleLog.mockRestore();
});
