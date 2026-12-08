import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import UserList from './UserList.jsx'
import ViewPost from './ViewPost.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

const router = createBrowserRouter([
  {
    path : '/',
    element : <UserList />,
    errorElement: <h1>error</h1>
  },
  {
    path : '/posts',
    element : <App />
  },
  {
    path:'/post/:id',
    element : <ViewPost />
  }
])

createRoot(document.getElementById('root')).render(
    <RouterProvider router={router}/>
)
