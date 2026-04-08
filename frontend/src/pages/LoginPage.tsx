import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export function LoginPage() {
  const { register, handleSubmit } = useForm<{ email: string; password: string }>();
  const { login } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="mx-auto mt-20 max-w-md rounded bg-white p-6 shadow">
      <h1 className="mb-4 text-2xl font-semibold">Login</h1>
      <form
        className="space-y-3"
        onSubmit={handleSubmit(async (values) => {
          await login(values.email, values.password);
          navigate('/');
        })}
      >
        <input className="w-full rounded border p-2" placeholder="Email" {...register('email')} />
        <input className="w-full rounded border p-2" type="password" placeholder="Password" {...register('password')} />
        <button className="w-full rounded bg-blue-600 p-2 text-white" type="submit">
          Sign In
        </button>
      </form>
    </div>
  );
}
