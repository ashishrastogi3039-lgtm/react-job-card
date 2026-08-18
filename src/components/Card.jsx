import React from 'react'
import { Bookmark } from "lucide-react";
const Card = (props) => {
  console.log(props.company);
  
  return (
    
       <div className="card">

      
      <div>
          <div className="top">
          <img
            src={props.logo}
            alt="Amazon"
          />
          <button>
            Save <Bookmark size={12} />
          </button>
        </div>

        <div className="center">
          <h3>
            {props.company} <span> {props.Posted}</span>
          </h3>

          <h2>{props.postr}</h2>
        </div>

          <div className="tag">
            <h4>{props.tag}</h4>
            <h4>{props.tagr}</h4>
          </div>
        </div>

        <div className="bottom">
          <div>
              <h3>{props.pay2}</h3>
              <p>{props. locatior}</p>
            </div>
            <button>Apply Now</button>
          </div>
  
        </div>
      
    
  )
}

export default Card
