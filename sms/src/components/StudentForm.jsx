import Navbar from "./Navbar.jsx"
import Form from "./Form.jsx"
import { useNavigate, useParams} from "react-router-dom"

function StudentForm() {
    const {id, mode} = useParams();

    return(
        <>
        <Navbar></Navbar>
        <Form mode={mode} id={id}></Form> 
        </>
    )
}

export default StudentForm 