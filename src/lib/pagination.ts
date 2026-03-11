export interface PaginationState {
  currentPage: number;
  totalPages: number;
  itemsPerPage: number;
}

export function calculateTotalPages(totalItems: number, itemsPerPage: number): number {
  if (totalItems <= 0 || itemsPerPage <= 0) return 1;
  return Math.ceil(totalItems / itemsPerPage);
}

export function paginate<T>(items: T[], page: number, perPage: number): T[] {
  if (page < 1) page = 1;
  if (perPage < 1) perPage = 1;
  
  const startIndex = (page - 1) * perPage;
  const endIndex = startIndex + perPage;
  
  return items.slice(startIndex, endIndex);
}

export function getPaginationRange(current: number, total: number): (number | string)[] {
  if (total <= 1) return [1];
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  const range: (number | string)[] = [];
  
  if (current <= 3) {
    range.push(1, 2, 3, 4, '...', total);
  } else if (current >= total - 2) {
    range.push(1, '...', total - 3, total - 2, total - 1, total);
  } else {
    range.push(1, '...', current - 1, current, current + 1, '...', total);
  }

  return range;
}
