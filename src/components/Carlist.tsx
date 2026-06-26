// Carlist.tsx
import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
//import type { DataGrid, GridColDef, GridCellParams, GridToolbar } from '@mui/x-data-grid';
import { DataGrid } from '@mui/x-data-grid';
import type { GridColDef, GridRenderCellParams } from '@mui/x-data-grid';
import Button from '@mui/material/Button';
import Snackbar from '@mui/material/Snackbar';
import Stack from '@mui/material/Stack';
import { getCars, deleteCar } from './carapi';
import AddCar from './AddCar';
import EditCar from './EditCar';

type CarlistProps = {
  logOut?: () => void;
}

function Carlist( {logOut}: CarlistProps) {

  const [open, setOpen] = useState(false);
  const queryClient = useQueryClient();

  const { data, isError, isLoading, isSuccess } = useQuery({
    queryKey: ['cars'],
    queryFn: getCars
  });

  const { mutate } = useMutation( {mutationFn: deleteCar, 
    onSuccess: () => {
      setOpen(true);
      queryClient.invalidateQueries( {queryKey: ['cars']} );
    },
    onError: (err) => {
      console.error(err);
    },
  }); 

  const columns: GridColDef[] = [
    {field: 'brand', headerName: 'Brand', width: 150},
    {field: 'model', headerName: 'Model', width: 150},
    {field: 'color', headerName: 'Color', width: 150},
    {field: 'registrationNumber', headerName: 'Reg.nr.', width: 150},
    {field: 'modelYear', headerName: 'Model Year', width: 150},
    {field: 'price', headerName: 'Price', width: 100},
    {
      field: 'edit',
      headerName: '',
      width: 90,
      sortable: false,
      filterable: false,
      disableColumnMenu: true,
      renderCell: (params: GridRenderCellParams) =>
        <EditCar cardata={params.row} />
    },
    {
      field: 'delete',
      headerName: '',
      width: 90,
      sortable: false,
      filterable: false,
      disableColumnMenu: true,
      renderCell: (params: GridRenderCellParams) => (
        <Button onClick={ () => {
            if (window.confirm(`Are you sure you want to delete ${params.row.brand} ${params.row.model}?`)) {
              mutate(params.row._links.car.href);
            } 
          } } size='small' variant='outlined'
        >
          Delete
        </Button>
      ),
    },
  ]; 

  if (isLoading) {
    return <span>Loading...</span>
  }
  else if (isError) {
    return <span>Error when fetching cars...</span>
  }
  else if (isSuccess) {
    return (
      <>
        <Stack direction="row" sx={{justifyContent:"space-between", alignItems:"center"}} >
          <AddCar />
          <Button onClick={logOut}>Log out</Button>
        </Stack>

        <DataGrid
          rows={data}
          columns={columns}
          disableRowSelectionOnClick={true}
          getRowId={row => row._links.self.href}
          showToolbar={true}
        />
        <Snackbar
          open={open}
          autoHideDuration={2000}
          onClose={() => setOpen(false)}
          message="Car deleted" />
        </>
    );
  }
}

export default Carlist;
