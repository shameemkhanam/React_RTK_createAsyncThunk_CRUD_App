import { RouterProvider } from 'react-router/dom';
import './App.css'
import Navbar from './components/Navbar'
import Create from './components/Create'
import { createBrowserRouter } from 'react-router';
import Read from './components/Read';
import Layout from './components/Layout';
import Update from './components/Update';

export const router = createBrowserRouter([
  {
    element: <Layout />, // Navbar lives here
    children: [
      { path: "/", element: <Create /> },
      { path: "/read", element: <Read /> },
      { path: "/edit/:id", element: <Update />}
    ],
  },
]);

function App() {

  return <RouterProvider router={router} />;
}

export default App

// https://6896ac90250b078c203ff10c.mockapi.io/api/v1/users