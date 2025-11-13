import { useState } from 'react'
function Home() {
    const[count, SetCount]=useState(false);
    const click=()=>{
        SetCount(!count);
    }
  return (
    <div>
    <button onClick={() => click()}>{count ? 'Unsubscribe' : 'Subscribe'}</button>    
    </div>
  )
}
export default Home