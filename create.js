import { useSelector , useDispatch } from "react-redux";
import { fetchData } from "./slice";
import { useEffect } from "react";
import CoinCard from './CoinCard';

export default function Create(){
    const {data , loading , err} = useSelector((state) => state.slice1);
    const dispatch = useDispatch()

    useEffect(()=>{
        dispatch(fetchData(15));
    },[])
    if(loading)
        return <h1>Data is loading</h1>

    if(err)
        return <h1>Error occurred</h1>

    return (
        <div style={{display:'flex', flexWrap:'wrap', justifyContent:'center'}}>
            {data.map((value)=> <CoinCard key={value.id} coin={value}/>
            )}
        </div>
    )
}