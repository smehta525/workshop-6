type Event = {
  id: number;
  title: string;
  date: string;
  location: string;
  description: string;
  availableTickets: number;
  price: number;
};

type Props = {
  event: Event;
};

export default function EventCard({ event }: Props) {
  return (
    <div style={{
      border: "1px solid #ccc",
      borderRadius: "8px",
      padding: "12px",
      margin: "10px"
    }}>
      <h3>{event.title}</h3>
      <p>Date: {event.date}</p>
      <p>Location: {event.location}</p>
      <p>{event.description}</p>
      <p>Tickets Available: {event.availableTickets}</p>
      <p>
        Price: {event.price === 0 ? "Free" : `$${event.price}`}
      </p>
    </div>
  );
}
