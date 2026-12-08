import './App.css'
import CourseList from './CourseList.jsx'
import {createContext} from 'react'

export const dataContext = createContext();

function App() {

  const data = "data is tranfered using useContext";

  return (
    <>
    <dataContext.Provider value={data}>
      <CourseList />
    </dataContext.Provider>
    </>
  )
}

export default App
