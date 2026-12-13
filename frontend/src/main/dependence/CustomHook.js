import axios from "axios";
import { useCallback, useEffect, useState } from "react";

export function useFetch(url) {
    const [data, setData] = useState([]);
    const load = useCallback(
        () => axios.get(url).then(r => setData(r.data)).catch(console.log), [url]);
    useEffect(() => { load(); }, [load]);
    return [data, load];   // load = 다시 불러오기
}