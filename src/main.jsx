import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { store } from './redux/store';
import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import App from './App';
import StudentDetail from './components/StudentDetail';
import StudentForm from './components/StudentForm';
import { studentLoader } from './loader';
import './style.css';
const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
  },
  {
    path: '/student/:id',
    element: <StudentDetail />,
    loader: studentLoader,
  },
  {
    path: '/add',
    element: <StudentForm />,
  },
  {
    path: '/edit/:id',
    element: <StudentForm />,
    loader: studentLoader,
  },
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <RouterProvider router={router} />
  </Provider>
);