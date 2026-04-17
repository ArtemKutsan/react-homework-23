import { useState, useEffect } from 'react';
import { login, resetState } from '../../redux/slices/authSlice';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router';

function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { isLoading, isError, isSuccess, message } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({ email: '', password: '' });
  const { email, password } = formData;

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    dispatch(login({ email, password }));
  };

  useEffect(() => {
    if (isSuccess) {
      navigate('/profile');
    }
    return () => {
      dispatch(resetState());
    };
  }, [isSuccess, navigate, dispatch]);

  return (
    <main>
      <div className="container max-w-md bg-white rounded-3xl py-8 my-8 border border-gray-200 shadow-[0px_12px_16px_0px_#00000010]">
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            name="email"
            value={email}
            onChange={handleChange}
            placeholder="Email"
            required
            className="min-h-10 w-full px-4 border border-gray-200 rounded-md"
          />
          <input
            type="password"
            name="password"
            value={password}
            onChange={handleChange}
            placeholder="Password"
            required
            className="min-h-10 w-full px-4 border border-gray-200 rounded-md"
          />
          <button
            className={`min-h-10 w-full px-4 rounded-md text-white ${
              isLoading ? 'bg-gray-400' : 'bg-blue-600 hover:bg-blue-700'
            }`}
            type="submit"
            disabled={isLoading}
          >
            {isLoading ? 'Logging in...' : 'Login'}
          </button>
          {isError && <p className="text-center text-red-600 font-medium">{message}</p>}
          {isSuccess && <p className="text-center text-green-600 font-medium">Login successful</p>}
        </form>
      </div>
    </main>
  );
}

export default LoginPage;
