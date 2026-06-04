import { useEffect, useState } from 'react';
import { api } from '../api/axios';

type User = {
  userId: string,
  email: string,
  username: string,
  role: string[]
}

type ProfileResponse = {
  message: string,
  user: User
}

export default function ProfilePage() {
  const [auth, setAuth] = useState<ProfileResponse | null>(null)
  useEffect(() => {
api
.get('/users/profile')
.then((res) => setAuth(res.data))
.catch(() => setAuth(null))
  }, []);

  if(!auth) return <p>Loading...</p>

  return (
    <div>
      <h1>Profile</h1>

      

      <p>Username: {auth.user.username} </p>
      <p>Email: {auth.user.email} </p>

      <h2>Roles</h2>
    
    </div>
  );
}
