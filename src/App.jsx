import './App.css';
import tickets from './data/tickets.js';
import TicketCard from './components/TicketCard';
import React from 'react';
import Dashboard from './components/Dashboard.jsx';

function App() {
  const [dataTickets, setDataTickets] = React.useState(tickets);
  const [selectedFilter, setSelectedFilter] = React.useState('Todos');
  console.log('Este é o filtro atual: ', selectedFilter);

  function activeStatus(valueId, valueStatus) {
    setDataTickets((prev) => {
      return prev.map((prevTicket) =>
        prevTicket.id === +valueId
          ? { ...prevTicket, status: valueStatus }
          : prevTicket,
      );
    });
  }

  const filteredTickets =
    selectedFilter === 'Todos'
      ? dataTickets
      : dataTickets.filter((ticket) => ticket.status === selectedFilter);
  return (
    <>
      <Dashboard tickets={dataTickets} setFilter={setSelectedFilter} />
      <ul>
        {filteredTickets.map((ticket) => {
          return (
            <TicketCard
              key={ticket.id}
              ticket={ticket}
              onStatusChange={activeStatus}
            />
          );
        })}
      </ul>
    </>
  );
}

export default App;
