import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Error from './components/Error';
import Home from './pages/Home';
import About from './pages/About';
import Careers from './pages/Careers';
import Locations from './pages/Locations';




const appRouter=createBrowserRouter([{
  element:<App/>,
  errorElement:<Error/>,
  children:[
    {
      element:<Home/>,
      path:'/'
    },
    {
      element:<About/>,
      path:"/about"
    },
    {
      element:<Careers/>,
      path:"/careers"
    },
    {
      element:<Locations/>,
      path:"/locations"
    }
  ]
}])
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <RouterProvider router={appRouter}/>
  </React.StrictMode>
);


