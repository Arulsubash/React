import { useEffect,useState } from 'react'

function useFetch(url) {

    const [datas, setDatas] = useState(null);
    const[error, setError] = useState(null);

    useEffect(() => {
        const controller = new AbortController();
        const signal = controller.signal;

        fetch(url, {signal})
        .then((response) => {
            if(!response.ok) {
                throw Error("Data Couldnt Received...");
            }
            return response.json();
        })
        .then((datas) => setDatas(datas))
        .catch((e) => {
            if(e != "AbortError: signal is aborted without reason") {
                setError(e);
            }
        });

        return(() => controller.abort())
    }, [url])

    return [datas, error];

}

export default useFetch