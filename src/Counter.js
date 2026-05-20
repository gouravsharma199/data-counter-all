import { useState } from "react";


export default function Counter(){
    const [step,setStep] = useState(0);
    const [count,setCount] = useState(0);
    
    const date =  new Date("7  jan 2023");
    date.setDate(date.getDate()+count);
  
    function heanleRest(){
      setCount(0);
      setStep(1);
    }
  
    return <div className="container">
          <input type="range" min={0}  max={10} value={step}  onChange={(e)=>setStep(Number(e.target.value))} />
          <div className="step">
            {/* <button onClick={()=>setStep((s)=>s-1)}>-</button> */}
            <label >{step}</label>
            {/* <button onClick={()=>setStep((s)=>s+1)}>+</button> */}
          </div>
          
          <div className="count">
            <button onClick={()=>setCount((c)=>(c-step))}>-</button>
            <input type="text" value={count} onChange={(e)=>setCount(Number(e.target.value))}/>
            <button  onClick={()=>setCount((c)=>c+step)}>+</button>
          </div>
  
          <span>
            {
              count===0?"Today is":count>0 ? `${count}days form today`:`${Math.abs(count)} days ago from today`
            }
          </span>
          <span>{date.toDateString()}</span>
          {(count !==0|| step !==1)?
         <div>
          <button onClick={heanleRest}>Reset</button>
         </div>:null}
    </div>
     
  }
  
  