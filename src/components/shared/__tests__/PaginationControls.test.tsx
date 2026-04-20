import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';

import PaginationControls from '../PaginationControls';

const mockPagination = {
  page: 2,
  limit: 10,
  total: 50,
  totalPages: 5,
  hasMore: true,
};

describe('PaginationControls', () => {
  it('renders pagination when there are multiple pages', () => {
    render(<PaginationControls pagination={mockPagination} basePath="/byte" />);

    expect(screen.getByRole('navigation', { name: 'Pagination' })).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
  });

  it('does not render when there is only one page', () => {
    const { container } = render(
      <PaginationControls
        pagination={{ ...mockPagination, totalPages: 1, hasMore: false }}
        basePath="/byte"
      />
    );

    expect(container.firstChild).toBeNull();
  });

  it('builds page links with only the page param when there are no filters', () => {
    render(<PaginationControls pagination={mockPagination} basePath="/byte" />);

    expect(screen.getByRole('link', { name: 'Page 1' })).toHaveAttribute('href', '/byte?page=1');
    expect(screen.getByRole('link', { name: 'Page 3' })).toHaveAttribute('href', '/byte?page=3');
  });

  it('preserves search query in page links', () => {
    render(
      <PaginationControls
        pagination={mockPagination}
        basePath="/byte"
        searchQuery="test"
      />
    );

    expect(screen.getByRole('link', { name: 'Page 1' })).toHaveAttribute(
      'href',
      '/byte?page=1&q=test'
    );
    expect(screen.getByRole('link', { name: 'Page 3' })).toHaveAttribute(
      'href',
      '/byte?page=3&q=test'
    );
  });

  it('preserves arbitrary other params in page links', () => {
    render(
      <PaginationControls
        pagination={mockPagination}
        basePath="/bloq"
        otherParams={{ category: 'Engineering', tags: 'nextjs,ai' }}
      />
    );

    expect(screen.getByRole('link', { name: 'Page 1' })).toHaveAttribute(
      'href',
      '/bloq?page=1&category=Engineering&tags=nextjs%2Cai'
    );
  });

  it('preserves both search query and other params together', () => {
    render(
      <PaginationControls
        pagination={mockPagination}
        basePath="/bloq"
        searchQuery="agent"
        otherParams={{ category: 'Engineering', tags: 'nextjs,ai' }}
      />
    );

    expect(screen.getByRole('link', { name: 'Page 3' })).toHaveAttribute(
      'href',
      '/bloq?page=3&q=agent&category=Engineering&tags=nextjs%2Cai'
    );
  });

  it('omits empty other params', () => {
    render(
      <PaginationControls
        pagination={mockPagination}
        basePath="/bloq"
        otherParams={{ category: '', tags: 'nextjs,ai' }}
      />
    );

    expect(screen.getByRole('link', { name: 'Page 1' })).toHaveAttribute(
      'href',
      '/bloq?page=1&tags=nextjs%2Cai'
    );
  });

  it('does not allow other params to override page', () => {
    render(
      <PaginationControls
        pagination={mockPagination}
        basePath="/bloq"
        otherParams={{ page: '99', category: 'Engineering' }}
      />
    );

    expect(screen.getByRole('link', { name: 'Page 1' })).toHaveAttribute(
      'href',
      '/bloq?page=1&category=Engineering'
    );
  });
});
