import styles from './TicketCard.module.css';

const TicketCard = ({ ticket, onStatusChange }) => {
  console.log(ticket);
  const statusClasses = {
    Aberto: styles.statusOpen,
    'Em andamento': styles.statusInProgress,
    Concluído: styles.statusCompleted,
  };
  const statusPriority = {
    Alta: styles.priorityHigh,
    Média: styles.priorityMedium,
    Baixa: styles.priorityLow,
  };
  return (
    <li>
      <h1>{ticket.title}</h1>
      <p>{ticket.requester}</p>
      <p className={statusPriority[ticket.priority]}>{ticket.priority}</p>
      <p className={statusClasses[ticket.status]}>
        {ticket.status}{' '}
        <select
          id={ticket.id}
          value={ticket.status}
          onChange={(event) => {
            onStatusChange(event.target.id, event.target.value);
          }}
        >
          <option value="Concluído">Concluído</option>
          <option value="Em andamento">Em andamento</option>
          <option value="Aberto">Aberto</option>
        </select>{' '}
      </p>
      <p>{ticket.description}</p>
    </li>
  );
};

export default TicketCard;
