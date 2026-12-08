import {useNavigate} from 'react-router-dom'

function Post(props) {

    const navigate = useNavigate();
    return(
        <div className="postBox" onClick={()=> navigate('/post/8' + props.id)}>
            <h3 className="title">Title:{props.title}</h3>
            <p className="userId">UserId:{props.userId}</p>
            <p className="msg">{props.msg}</p>
        </div>
    );
}

export default Post