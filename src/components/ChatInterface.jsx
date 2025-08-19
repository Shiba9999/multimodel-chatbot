import React, { useState } from "react";
import Send from "@mui/icons-material/Send";
import Add from "@mui/icons-material/Add";

export default function ChatInterface(){
  const [messages,setMessages]=useState([]);
  const [val,setVal]=useState("");

  const send = ()=>{
    const t=val.trim();
    if(!t) return;
    setMessages(m=>[...m,{type:"user",content:t}]);
    setVal("");
  };

  const key = (e)=>{ if(e.key==="Enter") send(); };

  return (
    <section className="chat">
      <div className="chat-input-row">
        <input
          className="chat-input"
          value={val}
          onChange={e=>setVal(e.target.value)}
          onKeyDown={key}
          placeholder="Type your message here..."
          aria-label="chat input"
        />
        <button className="input-button" onClick={send} disabled={!val.trim()}>
          {val.trim() ? <Send fontSize="small"/> : <Add fontSize="small"/>}
        </button>
      </div>

      <div className="chat-messages">
        {messages.map((m,idx)=>(
          <div key={idx} className={`message ${m.type}`}>{m.content}</div>
        ))}
      </div>
    </section>
  );
}
