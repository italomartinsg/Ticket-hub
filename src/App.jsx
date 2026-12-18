import './App.css';
import tickets from './data/tickets.js';
import TicketCard from './components/TicketCard';
import React from 'react';
import Dashboard from './components/Dashboard.jsx';
import TicketForm from './components/TicketForm.jsx';
import TicketDetails from './components/TicketDetails.jsx';
function isValidTicket(ticket) {
  if (typeof ticket === 'object' && ticket !== null && !Array.isArray(ticket)) {
    const validate =
      typeof ticket.id === 'number' &&
      typeof ticket.title === 'string' &&
      typeof ticket.requester === 'string' &&
      typeof ticket.description === 'string' &&
      typeof ticket.category === 'string' &&
      typeof ticket.priority === 'string' &&
      typeof ticket.status === 'string' &&
      typeof ticket.createdAt === 'string';

    return validate;
  } else {
    return false;
  }
}

function App() {
  const [dataTickets, setDataTickets] = React.useState(() => {
    try {
      const storedTickets = localStorage.getItem('tickethub-tickets');
      if (!storedTickets) {
        return tickets;
      }

      const parsedTickets = JSON.parse(storedTickets);

      if (!Array.isArray(parsedTickets)) {
        localStorage.removeItem('tickethub-tickets');
        return tickets;
      } else {
        const validateTickets = parsedTickets.filter((ticket) =>
          isValidTicket(ticket),
        );
        return validateTickets;
      }
    } catch (error) {
      console.error('Erro ao carregar chamados: ', error);
      return tickets;
    }
  });
  const [selectedFilter, setSelectedFilter] = React.useState('Todos');
  const [pesquisa, setPesquisa] = React.useState('');
  const [editTicket, setEditTicket] = React.useState(null);
  const [selectedTicket, setSelectedTicket] = React.useState(null);

  React.useEffect(() => {
    try {
      const ticketsJSON = JSON.stringify(dataTickets);
      localStorage.setItem('tickethub-tickets', ticketsJSON);
    } catch (error) {
      console.error('Erro ao inserir dados no storage: ', error);
    }
  }, [dataTickets]);

  const selectedTicketDetails = dataTickets.find(
    (ticket) => ticket.id === selectedTicket,
  );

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
    if (selectedTicket === id) {
      setSelectedTicket(null);
    }
  }

  function handleViewDetails(ticket) {
    setSelectedTicket(ticket.id);
  }
  function closeDetails() {
    setSelectedTicket(null);
  }
  return (
    <>
      <TicketForm
        addTicket={addNewTicket}
        editTicket={editTicket}
        updateTicket={updateTicket}
        cancelEdit={cancelEdit}
        onStatusChange={activeStatus}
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
                handleViewDetails={handleViewDetails}
              />
            );
          })
        )}
        {}
      </ul>
      <TicketDetails
        selectedTicketDetails={selectedTicketDetails}
        closeDetails={closeDetails}
      />
    </>
  );
}

export default App;
