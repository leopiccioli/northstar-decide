import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { BelowThresholdTable } from '@/components/stats/BelowThresholdTable';

afterEach(cleanup);

const rows = [
  { key: 'A', count: 3, dinero: 2, desarrollo: 8, diversion: 5 },
  { key: 'B', count: 20, dinero: 9, desarrollo: 3, diversion: 7 },
];

describe('small sample sorting', () => {
  for (const label of ['Sector', 'Edad', 'País']) {
    it(`sorts every D and n in both directions for ${label}`, () => {
      render(<MemoryRouter><BelowThresholdTable label={label} rows={rows} /></MemoryRouter>);
      for (const [name, descending] of [['Dinero', 'B'], ['Desarrollo', 'A'], ['Diversión', 'B'], ['n', 'B']]) {
        const button = screen.getByRole('button', { name });
        fireEvent.click(button);
        let dataRows = screen.getAllByRole('row').slice(1);
        expect(within(dataRows[0]).getAllByRole('cell')[0]).toHaveTextContent(descending);
        fireEvent.click(button);
        dataRows = screen.getAllByRole('row').slice(1);
        expect(within(dataRows[0]).getAllByRole('cell')[0]).toHaveTextContent(descending === 'A' ? 'B' : 'A');
      }
      expect(rows[0].key).toBe('A');
    });
  }
});