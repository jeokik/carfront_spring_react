import { useState } from 'react';
import axios from 'axios';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import Snackbar from '@mui/material/Snackbar';

import Carlist from './Carlist';

type User = {
  username: string;
  password: string;
}

function Login() {
  const [user, setUser] = useState<User>({
    username: '',
    password: ''
  });
  const [isAuthenticated, setAuth] = useState(false);
  const [open, setOpen] = useState(false);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setUser({...user, [event.target.name] : event.target.value});
  }

  const handleLogin = () => {
    axios.post(import.meta.env.VITE_API_URL + "/login", user, {
      headers: { 'Content-Type': 'application/json' }
    })
    .then(res => {
      console.log(res.status);
      console.log(res.headers);
      console.log(res.headers.authorization);

      const jwtToken = res.headers.authorization;

      if (jwtToken !== null) {
        console.log("JWT =", jwtToken);
        sessionStorage.setItem("jwt", jwtToken);
        setAuth(true);
      }
      else {
        console.log(">> Error: There is no jwtToken..");
      }
    })
    .catch(() => setOpen(true));
  }  

  const handleLogout = () => {
    setAuth(false);
    sessionStorage.setItem("jwt", "");
  }

  if (isAuthenticated) {
    return <Carlist logOut={handleLogout} />;
  }
  else {
    return(
      <Stack spacing={2} sx={{alignItems:"center"}} >
        <TextField
          name="username"
          label="Username"
          onChange={handleChange} />
        <TextField
          type="password"
          name="password"
          label="Password"
          onChange={handleChange}/>
        <Button
          variant="outlined"
          color="primary"
          onClick={handleLogin}>
            Login
        </Button>
        <Snackbar
          open={open}
          autoHideDuration={3000}
          onClose={() => setOpen(false)}
          message="Login failed: Check your username and password"
        />
      </Stack>
    );
  }
}

export default Login;
