import User from './User'
import useFetch from './useFetch'
import {Link} from 'react-router-dom'

function UserList() {

    const [users, error] = useFetch("https://jsonplaceholder.typicode.com/users");

    if(!users) {
        return(
            <>
             {!error && <p>Loading...</p>}
             {error && <p>{error}</p>}
             <Link to="/posts">Navigate To posts</Link>
            </>
        );
    }

    const Users = users.map((user) => <User userName={user.username} id={user.id} mail={user.email}/>);

    return(
        <>
          {Users}
          <Link to="/posts">Navigate To posts</Link>
        </>
    );
}

export default UserList