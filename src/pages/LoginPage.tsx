import { type SubmitEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { api } from '../api/axios';

type ApiError = {
  message: string;
};

export default function LoginPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: '',
    password: '',
  });

  const [error, setError] = useState('');

  async function handleSubmit(e: SubmitEvent) {
    e.preventDefault();

    try {
      await api.post('/users/login', form)
      navigate('/profile');
    } catch (error: unknown) {
      if (axios.isAxiosError<ApiError>(error)) {
        if (error.response?.status === 401) {
          setError('Invalid credentials. Check email/password or register first.');
          return;
        }

        if (error.response?.status === 429) {
          setError('Too many login attempts. Please wait and try again.');
          return;
        }

        setError(error.response?.data?.message ?? 'Login failed');
      } else {
        setError('Unexpected error');
      }
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>Login</h1>

      <input placeholder="Email" value={form.email} onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))} />

      <input type="password" placeholder="Password" value={form.password} onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))} />

      <button type="submit">Login</button>

      {error && <p>{error}</p>}
    </form>
  );
}

