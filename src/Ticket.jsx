import TicketNum from "./TicketNum";
import "./Ticket.css";

export default function Ticket({ticket}) {
  return (
    <div className="Ticket">
        <p>Ticket</p>
      {ticket.map((num, idx) => (
        <TicketNum num={num} key={idx}/>
      ))}
    </div>
  );
  // This component receives a ticket array as a prop and renders each number using the TicketNum component 
  // It maps over the ticket array and passes each number to TicketNum, also providing a unique key for each element
}
export {Ticket};