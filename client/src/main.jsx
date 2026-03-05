import React from 'react'
import ReactDOM from 'react-dom/client'
import {createBrowserRouter,RouterProvider} from "react-router-dom";
import './index.css'

import Homepage from './routes/homepage/Homepage.jsx'
import LogInPage from './routes/login-page/LogInpage.jsx';
import SignUpPage from './routes/signup-page/SignUppage.jsx';
import DashboardPage from './routes/dashboardpage/Dashboardpage.jsx';
import ChatPage from './routes/chatpage/Chatpage.jsx';
import RootLayout from './layouts/rootlayout/RootLayout.jsx';
import DashboardLayout from './layouts/dashboardLayout/DashboardLayout.jsx';


const router = createBrowserRouter([
 {
  element: <RootLayout/>,
   children:[
      {
    path: "/",
    element: <Homepage />,
      },
       {
    path: "/sign-in/*",
    element: <LogInPage />,
      },
       {
    path: "/sign-up/*",
    element: <SignUpPage/>,
      },
      {
        element: <DashboardLayout/>,
        children:[{
        path: "/dashboard",
        element: <DashboardPage/>,
        },
        {
        path: "/dashboard/chats/:id",
        element: <ChatPage/>,
        },

      ]
      }
    ],
  },
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
   <RouterProvider router={router} />
  </React.StrictMode>,
)
