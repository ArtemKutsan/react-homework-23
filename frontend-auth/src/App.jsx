import './App.css';
import { Outlet } from 'react-router';
import Nav from './components/nav';

function App() {
  return (
    <>
      <Nav />
      <Outlet />
    </>
  );
}

export default App;
