import { NavLink } from 'react-router';

const navMenu = [
  { id: 'home', path: '/', title: 'Home' },
  { id: 'login', path: '/login', title: 'Login' },
  { id: 'register', path: '/register', title: 'Register' },
  { id: 'profile', path: '/profile', title: 'Profile' },
];

function Nav() {
  return (
    <nav className="flex justify-center p-4 font-semibold">
      {navMenu.map((menuItem) => (
        <NavLink
          key={menuItem.id}
          to={menuItem.path}
          className={({ isActive }) =>
            isActive
              ? 'text-gray-800 mx-4 hover:text-gray-800'
              : 'text-gray-400 mx-4 hover:text-gray-800'
          }
        >
          {menuItem.title}
        </NavLink>
      ))}
    </nav>
  );
}

export default Nav;
