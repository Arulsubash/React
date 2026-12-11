import Home from "./pages/Home.jsx"
import Students from "./components/StudentList.jsx"
import StudentForm from "./components/StudentForm.jsx"
import Student from "./pages/Student.jsx"
import {createBrowserRouter, RouterProvider} from "react-router-dom"

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home></Home>,
    errorElement: <p>404 Page not found.</p>
  },
  {
    path: "/students",
    element: <Students></Students>
  },
  {
    path: "/form/:mode/:id",
    element: <StudentForm></StudentForm>
  },
  {
    path: "/student/:id",
    element: <Student></Student>
  }
])

function App() {
  return (
    <>
      <RouterProvider router={router}></RouterProvider>
    </>
  )
}

export default App
