import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router';
import { logout } from '../../redux/slices/authSlice';

function ProfilePage() {
  const { user } = useSelector((state) => state.auth);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <div className="container max-w-md bg-white rounded-3xl py-8 my-8 border border-gray-200 shadow-[0px_12px_16px_0px_#00000010]">
      <h1 className="mb-4">
        {user ? (
          <span>
            {user.id}
            <br /> {user.email}
          </span>
        ) : (
          'Login into account'
        )}
      </h1>
      <button
        className={`min-h-10 w-full px-4 rounded-md text-white ${
          user ? 'bg-red-600 hover:bg-red-700' : 'bg-blue-600 hover:bg-blue-700'
        }`}
        onClick={user ? handleLogout : () => navigate('/login')}
      >
        {user ? 'Logout' : 'Login'}
      </button>
    </div>
  );
}

export default ProfilePage;
