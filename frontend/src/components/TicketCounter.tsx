import { useState } from "react";

type Props = {
  eventTitle: string;
  maxTickets: number;
};

export default function TicketCounter({ eventTitle, maxTickets }: Props) {
  const [count, setCount] = useState(0);

  const increase = () => {
    if (count < maxTickets) {
      setCount(count + 1);
    }
  };

  const decrease = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  return (
    <div>
      <h2>{eventTitle}</h2>

      <button onClick={decrease}>−</button>
      <span style={{ margin: "0 10px" }}>{count}</span>
      <button onClick={increase}>+</button>

      {count > 0 && (
        <p>{count} tickets selected for {eventTitle}.</p>
      )}
    </div>
  );
}