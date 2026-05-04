import { useState } from "react";
import { genTicket, sum } from "./helper";
import { Ticket } from "./Ticket";
import Button from "./Button";
import "./Lottery.css";

export default function Lottery({ n = 4, winCondition }) {
  let [ticket, setTicket] = useState(genTicket(n));
  let isWinning = winCondition(ticket);

  let buyTicket = () => {
    setTicket(genTicket(n));
  };

  return (
    <div className={`Lottery ${isWinning ? "winning" : ""}`}>
      <h1>Lottery Game!</h1>
      <Ticket ticket={ticket}/>
      <Button action={buyTicket}/>
      {isWinning && <h3 className="win-message">🎉 Congratulations, you won! 🎉</h3>}
    </div>
  );
}
