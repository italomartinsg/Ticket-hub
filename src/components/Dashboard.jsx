const Dashboard = ({ tickets, setFilter, pesquisa, setPesquisa }) => {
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
  }
  return (
    <div>
      <div>
        <label htmlFor="pesquisar">Pesquisar:</label>
        <input
          name="pesquisar"
          id="pesquisar"
          type="text"
          value={pesquisa}
          onChange={({ target }) => {
            setPesquisa(target.value);
          }}
        />
      </div>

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
