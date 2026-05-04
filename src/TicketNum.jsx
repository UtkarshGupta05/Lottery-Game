import "./TicketNum.css";
export default function TicketNum ({num}){
    return (
        <span className="TicketNum">{num}</span>
    );
    // This component displays a single number in the ticket
    // It receives the number as a prop and renders it inside a span with a class for styling   
}