import React, { useRef, useState } from 'react'

const App = () => {
  const [time, setTime] = useState(0);
  const [sec, setSec] = useState(0);
  const [min, setMin] = useState(0);
  const [start, setStart] = useState(true);
  const timerRef = useRef(null); // store interval ID

 const handleStart = () => {
   setStart(false);
  // const ct = time;
   const startTime = Date.now() - (time*1000);
   
   timerRef.current = setInterval(() => {
     const elapsed = ((Date.now() - startTime)/1000);
     setMin( Math.floor(elapsed / 60))
     setSec(Math.floor(elapsed % 60));
    //  console.log("Min: " +);
    //  console.log("SEC: " + )
     setTime(elapsed);
   }, 1000); // interval in ms (10ms)
 };

 const handleStop = () => {
   setStart(true);
   setMin(0)
   setSec(0)
   clearInterval(timerRef.current);
   timerRef.current = null; // clean up
 };

  return (
    <div>
      <h1>Stopwatch</h1>
      {sec < 10 ? (
        <h4>Time: {min + ":0" + sec}</h4>
      ) : (
        <h4>Time: {min + ":" + sec}</h4>
      )}

      {/* <h4>Min: {min}</h4> */}
      {/* <h4>Sec: {sec.toFixed(2)}</h4> */}
      {start && <button onClick={() => handleStart()}>Start</button>}
      {!start && <button onClick={() => handleStop()}>Stop</button>}
      <button
        onClick={() => {
          setTime(0);
          handleStop();
        }}
      >
        Reset
      </button>
    </div>
  );
}

export default App