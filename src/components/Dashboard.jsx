const Dashboard = ({ tickets, setFilter }) => {
  const totalAbertos = tickets.filter(
    (ticket) => ticket.status === 'Aberto',
  ).length;
  const totalEmAndamento = tickets.filter(
    (ticket) => ticket.status === 'Em andamento',
  ).length;
  const totalConcluido = tickets.filter(
    (ticket) => ticket.status === 'Concluído',
  ).length;

  function filtrar(filtro) {
    console.log(filtro);
    setFilter(filtro);
    // if (filtro === 'Todos') {
    //   return setFilter('Todos');
    // }
    // return setFilter(tickets.filter((ticket) => ticket.status === filtro));
  }
  return (
    <div>
      <p>Quantidades total de chamados: {tickets.length} </p>

      <label htmlFor="filtrarTickets">Filtrar Chamados por:</label>
      <select
        id="filtrarTickets"
        name="filtrarTickets"
        defaultValue={'Todos'}
        onChange={({ target }) => {
          filtrar(target.value);
        }}
      >
        <option value={'Todos'}>
          Todos <span>{tickets.length}</span>
        </option>
        <option value={'Aberto'}>
          Abertos <span>{totalAbertos}</span>
        </option>
        <option value={'Em andamento'}>
          Em Andamento <span>{totalEmAndamento}</span>
        </option>
        <option value={'Concluído'}>
          Concluído <span>{totalConcluido}</span>
        </option>
      </select>
    </div>
  );
};

export default Dashboard;
