import './App.css';
import tickets from './data/tickets.js';
import TicketCard from './components/TicketCard';
import React from 'react';
import Dashboard from './components/Dashboard.jsx';

function App() {
  const [dataTickets, setDataTickets] = React.useState(tickets);
  const [selectedFilter, setSelectedFilter] = React.useState('Todos');
  const [pesquisa, setPesquisa] = React.useState('');

  function activeStatus(valueId, valueStatus) {
    setDataTickets((prev) => {
      return prev.map((prevTicket) =>
        prevTicket.id === +valueId
          ? { ...prevTicket, status: valueStatus }
          : prevTicket,
      );
    });
  }

  const renderTasks = dataTickets.filter((ticket) => {
    const statusValido =
      selectedFilter === 'Todos' || ticket.status === selectedFilter;

    const pesquisaValida = ticket.title
      .toLowerCase()
      .includes(pesquisa.trim().toLowerCase());

    return statusValido && pesquisaValida;
  });

  return (
    <>
      <Dashboard
        tickets={dataTickets}
        setFilter={setSelectedFilter}
        pesquisa={pesquisa}
        setPesquisa={setPesquisa}
      />
      <ul>
        {renderTasks.length === 0 ? (
          <li>Sem registros de tickets</li>
        ) : (
          renderTasks.map((ticket) => {
            return (
              <TicketCard
                key={ticket.id}
                ticket={ticket}
                onStatusChange={activeStatus}
              />
            );
          })
        )}
        {}
      </ul>
    </>
  );
}

export default App;
