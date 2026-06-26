// Carlist.test.tsx 
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { describe, test, expect } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import userEvent from '@testing-library/user-event';
import Carlist from './components/Carlist';
//import AddCar from './components/AddCar';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
    },
  },
});

const wrapper = ( {children} : {children: React.ReactNode} ) => (
    <QueryClientProvider client = {queryClient}> {children} </QueryClientProvider>
);

describe( "Carlist tests", () => {
  test( "component renders", () => {
    render( <Carlist />, {wrapper});
    expect(screen.getByText(/Loading/i)).toBeInTheDocument();
  } );

  test( "Cars are fetched", async () => {
    render( <Carlist />, {wrapper});
    //screen.debug();
    console.log(window.location.href);
    console.log(window.location.origin);
    await waitFor( () => screen.getByText(/New Car/i) );
    expect(screen.getByText(/Ford/i)).toBeInTheDocument();
  } );

  test( "Open new car modal", async () => {
    render(<Carlist />, { wrapper });
    await waitFor( () => screen.getByText(/New Car/i) );
    await userEvent.click( screen.getByText(/New Car/i) );
    expect( screen.getByText(/Save/i) ).toBeInTheDocument();
  } );

  /*
  test( "Check AddCar", () => {       // >Well passed..
    render( <AddCar />, {wrapper} );
    screen.debug();
    expect( screen.getByText(/New Car/i) ).toBeInTheDocument();
  } );

*/
} );
