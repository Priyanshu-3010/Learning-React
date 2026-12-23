import { useState } from "react";
function App(){
  // let count = 0;

  // first one is just like count = 0 and other one is function
let [count,setcount] = useState(0);

   function increaseNumber(){
    count++;
    setcount(count);
    // console.log(count);

    // direct dom ki help nhi leni REACT me ye kam khud react kr dega iske liye abhi hum hooks ki help lege 
  //   const para=document.querySelector('p');
  //   para.textContent= `Counter : ${count}`;
   }

  return (
    <>
    <p>Counter : {count}</p>
    <button onClick={increaseNumber}>Increment</button>
    </>
  )
}
export default App;