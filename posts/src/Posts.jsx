import useFetch from './useFetch'
import Post from "./Post.jsx"
import {Link} from 'react-router-dom'

function Posts() {

    const [posts, error] = useFetch("https://jsonplaceholder.typicode.com/posts");

    if(!posts) {
        return(
            <>
            {!error && <p>Loading...</p>}
            {error && <p>{error}</p>}
            <Link to="/">Home</Link>
            </>
        );
    }

   const postsList = posts.map((post)=><Post key = {post.id} id={post.id} title={post.title} userId={post.userId} msg={post.body}/>); 

    return(
        <>
         {postsList}
        <Link to="/">Home</Link>
        </>
    );
}

export default Posts