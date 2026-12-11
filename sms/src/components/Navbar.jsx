import { Link } from "react-router-dom"

function Navbar(props) {
    return(
        <nav className="navbar md:navbar-expand bg-1">
            <div className="container-fluid">
                <a className="navbar-brand" href="#">Student Management System</a>
                <button className="btn-icon navbar-toggler" type="button" data-bs-toggle="drawer" data-bs-target="#navbarDrawer" aria-controls="navbarDrawer" aria-label="Toggle navigation">
                <span className="navbar-toggler-icon" aria-hidden="true"></span>
                </button>
                <dialog className="drawer drawer-end" id="navbarDrawer" aria-labelledby="navbarDrawerLabel">
                <div className="drawer-header">
                    <h5 className="drawer-title" id="navbarDrawerLabel">Menu</h5>
                    <button type="button" className="btn-close" data-bs-dismiss="drawer" aria-label="Close"></button>
                </div>
                <div className="drawer-body mb-2 md:mb-0">
                    <ul className="nav navbar-nav me-auto">
                    { props.name != "Home" && <li className="nav-item">
                        <Link className="nav-link active" aria-current="page" to="/">Home</Link>
                    </li>}
                    { props.name != "Students" && <li className="nav-item">
                        <Link className="nav-link" to="/students">Students</Link>
                    </li>}
                    { props.name != "Add Student" && props.name != "Students"  && <li className="nav-item">
                        <Link className="nav-link" to={`/form/add/${props.id}`} >Add Student</Link>
                    </li>}
                    </ul>
                </div>
                </dialog>
            </div>
        </nav>
    );
}

export default Navbar;