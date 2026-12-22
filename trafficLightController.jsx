import React from 'react';
import { useState, useEffect } from 'react'

const LIGHTS = {
  red:    { duration: 3000, next: "yellow" },
  yellow: { duration: 2000, next: "green" },
  green:  { duration: 5000, next: "red" },
};

export function TraffiLightController() {
  const [active, setActive] = useState("red");

  useEffect(()=> {
    const {duration, next} = LIGHTS[active];
    const id = setTimeout(()=> setActive(next), duration);
    return ()=>clearTimeout(id);
  }, [active])
  
  const styles = {
    main: {
      padding: '20px',
    },
    title: {
      color: '#5C6AC4'
    },
  };

  return (
    <div style={styles.main}>
      <>
       {Object.keys(LIGHTS).map((color) => (
        <div
           key={color}
           style={{
            width: 80,
            height: 80,
            margin: 8,
            borderRadius: "50%",
            background: color,
            opacity: active === color ? 1 : 0.2
           }} 
        />
       ))}
      </>
      <div style={{marginTop: "30px"}}>
        <strong>{active.toUpperCase()}</strong>
      </div>
    </div>
  )
}


