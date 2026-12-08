
import { render, screen } from '@testing-library/react';
import { SearchResultList } from './searchResultList';
import { fireEvent } from '@testing-library/react';


test('displays the restaurant names', () => {
  const mockResults = [
    {
      slug: 'pizza-place',
      name: 'Pizza Place'
    },
    {
      slug: 'burger-house',
      name: 'Burger House'
    }
  ];

  render(
    <SearchResultList
      results={mockResults}
      setSelectedResult={jest.fn()}
    />
  );

  expect(screen.getByText('Pizza Place')).toBeInTheDocument();
  expect(screen.getByText('Burger House')).toBeInTheDocument();
});


test('displays a maximum of 10 restaurants', () => {
  const mockResults = Array.from({ length: 15 }, (_, index) => ({
    slug: `restaurant-${index}`,
    name: `Restaurant ${index}`
  }));

  render(
    <SearchResultList
      results={mockResults}
      setSelectedResult={jest.fn()}
    />
  );

  expect(screen.getAllByText(/^Restaurant \d+$/)).toHaveLength(10);
});


test('selects a restaurant when clicked', () => {
  const mockSetSelectedResult = jest.fn();

  const mockRestaurant = {
    slug: 'pizza-place',
    name: 'Pizza Place'
  };

  render(
    <SearchResultList
      results={[mockRestaurant]}
      setSelectedResult={mockSetSelectedResult}
    />
  );

  fireEvent.click(screen.getByText('Pizza Place'));

  expect(mockSetSelectedResult).toHaveBeenCalledWith(mockRestaurant);
});

test('does not display any restaurants when results are empty', () => {
  render(
    <SearchResultList
      results={[]}
      setSelectedResult={jest.fn()}
    />
  );

  expect(screen.queryByText('Pizza Place')).not.toBeInTheDocument();
});
