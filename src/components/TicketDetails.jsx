const TicketDetails = ({ closeDetails, selectedTicketDetails }) => {
  console.log(selectedTicketDetails);

  if (!selectedTicketDetails) {
    return null;
  }
  return (
    <div>
      <h1>{selectedTicketDetails.title}</h1>
      <p>ID do chamado: {selectedTicketDetails.id}</p>
      <p>Solicitante: {selectedTicketDetails.requester}</p>
      <p>Descrição do chamado: {selectedTicketDetails.description}</p>
      <p>Categoria do chamado: {selectedTicketDetails.category}</p>
      <p>Prioridade do chamado: {selectedTicketDetails.priority}</p>
      <p>Status do chamado : {selectedTicketDetails.status}</p>
      <p>
        Data de criação:{' '}
        {selectedTicketDetails.createdAt.toLocaleString('pt-BR')}
      </p>
      <button type="button" onClick={closeDetails}>
        Fechar
      </button>
    </div>
  );
};

export default TicketDetails;
