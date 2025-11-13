import { useState } from 'react'
function Like() {
    const[count, SetCount]=useState(false);
    const click=()=>{
        SetCount(!count);
    }
  return (
    <div>
    <button onClick={() => click()}>{count ? 'Liked' : 'Like'}</button>    
    </div>
  )
}
export default Like