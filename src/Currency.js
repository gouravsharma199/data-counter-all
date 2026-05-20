import { useEffect } from "react";
import { useState } from "react";

// `https://api.frankfurter.app/latest?amount=100&from=EUR&to=USD`

export default function Currency() {
const [currency,setCurrency] = useState("USD");
const [secondCurrency,setSecondCurrency] =  useState("EUR");
const [ammount,setAmmount] = useState(1);
const [exchange,setExchange]= useState("");
const [isLoading,setIsLoading] = useState(false);
  // function handleChange(e){
  //     setCurrency(e);
  // }

  useEffect(function(){
      async  function fetchCurrency(){
        setIsLoading(true);
        const res= await fetch(`https://api.frankfurter.app/latest?amount=${ammount}&from=${currency}&to=${secondCurrency}`);
        const data = await res.json();
        setExchange(data.rates[secondCurrency]);
        setIsLoading(false);
      }  
      if(currency===secondCurrency)
      return setExchange(ammount);
      fetchCurrency();
      console.log("fetch");
  },[ammount,currency,secondCurrency]);
  console.log(currency);
  console.log(secondCurrency); 
    return (
      <div>
        <input type="text" disabled={isLoading} value={ammount} onChange={(e) => setAmmount(Number(e.target.value))}  />
        <select value={currency} onChange={(e) => setCurrency(e.target.value)} >
          <option value="USD">USD</option>
          <option value="EUR">EUR</option>
          <option value="CAD">CAD</option>
          <option value="INR">INR</option>
        </select>
        <select value={secondCurrency} onChange={(e) => setSecondCurrency(e.target.value)}>
          <option value="USD">USD</option>
          <option value="EUR">EUR</option>
          <option value="CAD">CAD</option>
          <option value="INR">INR</option>
        </select>
        <p >{exchange} {secondCurrency}</p>
      </div>
    );
  }
  