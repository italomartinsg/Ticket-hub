import styles from './TicketCard.module.css';

const TicketCard = ({
  ticket,
  onStatusChange,
  handleEdit,
  deleteTicket,
  handleViewDetails,
}) => {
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
      <button
        type="button"
        onClick={() => {
          const confirmedDelete = window.confirm('Excluir Tarefa?');
          if (confirmedDelete) {
            deleteTicket(ticket.id);
          }
        }}
      >
        Deletar
      </button>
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
        <button
          type="button"
          onClick={() => {
            handleEdit(ticket);
          }}
        >
          Editar
        </button>
        <button
          type="button"
          onClick={() => {
            handleViewDetails(ticket);
          }}
        >
          Detalhes
        </button>
      </p>
      <p>{ticket.description}</p>
    </li>
  );
};

export default TicketCard;
