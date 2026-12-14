import './App.css';
import tickets from './data/tickets.js';
import TicketCard from './components/TicketCard';
import React from 'react';
import Dashboard from './components/Dashboard.jsx';
import TicketForm from './components/TicketForm.jsx';

function App() {
  const [dataTickets, setDataTickets] = React.useState(tickets);
  const [selectedFilter, setSelectedFilter] = React.useState('Todos');
  const [pesquisa, setPesquisa] = React.useState('');
  const [editTicket, setEditTicket] = React.useState(null);
  console.log(dataTickets);
  function activeStatus(valueId, valueStatus) {
    setDataTickets((prev) => {
      return prev.map((prevTicket) =>
        prevTicket.id === +valueId
          ? { ...prevTicket, status: valueStatus }
          : prevTicket,
      );
    });
  }

  function addNewTicket(newTicket) {
    function gerarID(prev) {
      const maiorID = prev.reduce((acc, atual) => {
        if (acc <= atual.id) {
          acc = atual.id;
          return acc;
        }

        return acc;
      }, 0);
      return maiorID + 1;
    }

    setDataTickets((prev) => [...prev, { id: gerarID(prev), ...newTicket }]);
  }

  const renderTasks = dataTickets.filter((ticket) => {
    const statusValido =
      selectedFilter === 'Todos' || ticket.status === selectedFilter;

    const pesquisaValida = ticket.title
      .toLowerCase()
      .includes(pesquisa.trim().toLowerCase());

    return statusValido && pesquisaValida;
  });

  function handleEdit(ticket) {
    setEditTicket(ticket);
  }

  function updateTicket(updateTicket) {
    setDataTickets((prev) => {
      return prev.map((ticket) => {
        if (ticket.id === updateTicket.id) {
          return { ...ticket, ...updateTicket };
        }
        return ticket;
      });
    });
    setEditTicket(null);
  }
  function cancelEdit() {
    setEditTicket(null);
  }
  function deleteTicket(id) {
    setDataTickets((prev) => {
      return prev.filter((ticket) => ticket.id !== id);
    });
    if (editTicket && id === editTicket.id) {
      setEditTicket(null);
    }
  }
  return (
    <>
      <TicketForm
        addTicket={addNewTicket}
        editTicket={editTicket}
        updateTicket={updateTicket}
        cancelEdit={cancelEdit}
      ></TicketForm>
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
                handleEdit={handleEdit}
                deleteTicket={deleteTicket}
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
