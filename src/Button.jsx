import "./Button.css";

export default function Button({action}){
    return <button className="buy-btn" onClick={action}>Buy New Ticket</button>;
}

export {Button};