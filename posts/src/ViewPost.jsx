import { useParams } from 'react-router-dom'
import useFetch from './useFetch'

function ViewPost() {

    const {id}= useParams();
    const [post, error] = useFetch("https://jsonplaceholder.typicode.com/posts/" + id);



    return (
        <>
        {post && <div>
            <h1>{post.title}</h1>
            <p>{post.body}</p>
        </div>}
        </>
    )
}

export default ViewPost