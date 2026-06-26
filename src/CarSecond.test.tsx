import { describe, test, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
//import App from './App';
import CarSecond from './CarSecond';

describe("CarSecond tests", () => {
  test("component renders", () => {
    render(<CarSecond />);
    expect(screen.getByText(/Car Shop/i)).toBeInTheDocument();
  })
});