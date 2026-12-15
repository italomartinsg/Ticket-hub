import React from 'react';
const initialForm = {
  title: '',
  requester: '',
  description: '',
  category: '',
  priority: '',
};

const TicketForm = ({ addTicket, editTicket, updateTicket, cancelEdit }) => {
  const [form, setForm] = React.useState(initialForm);

  const [error, setError] = React.useState(null);
  React.useEffect(() => {
    if (editTicket !== null) {
      setForm({
        id: editTicket.id,
        title: editTicket.title,
        requester: editTicket.requester,
        description: editTicket.description,
        category: editTicket.category,
        priority: editTicket.priority,
        status: editTicket.status,
        createdAt: editTicket.createdAt,
      });
    } else {
      setForm(initialForm);
    }
  }, [editTicket]);

  function handleChange({ target }) {
    const { id, value } = target;
    setForm((prev) => ({ ...prev, [id]: value }));
  }
  function handleSubmit(event) {
    event.preventDefault();
    if (form.title.trim() && form.requester.trim() && form.description.trim()) {
      const newTicket = {
        title: form.title.trim(),
        requester: form.requester.trim(),
        description: form.description.trim(),
        category: form.category,
        priority: form.priority,
        status: editTicket ? editTicket.status : 'Aberto',
        createdAt: editTicket ? editTicket.createdAt : new Date(),
      };
      if (editTicket) {
        updateTicket({ ...newTicket, id: editTicket.id });
      } else {
        addTicket(newTicket);
      }

      setForm(initialForm);
      setError(null);
    } else {
      setError('Preencha todos os campos corretamente!');
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="title">Título do chamado</label>
      <input
        type="text"
        id="title"
        name="title"
        value={form.title}
        onChange={handleChange}
        required
      />

      <label htmlFor="requester">Soliciante</label>
      <input
        type="text"
        id="requester"
        name="requester"
        value={form.requester}
        onChange={handleChange}
        required
      />
      <label htmlFor="description">Descrição do chamado</label>
      <textarea
        name="description"
        id="description"
        value={form.description}
        onChange={handleChange}
        required
      />

      <label htmlFor="category">Categoria</label>
      <select
        name="category"
        id="category"
        value={form.category}
        onChange={handleChange}
        required
      >
        <option value="" disabled>
          Escolher categoria
        </option>
        <option value="Hardware">Hardware</option>
        <option value="Software">Software</option>
        <option value="Windows">Windows</option>
        <option value="Rede">Rede</option>
        <option value="Acesso">Acesso</option>
        <option value="Infraestrutura">Infraestrutura</option>
        <option value="Impressora">Impressora</option>
      </select>
      <label htmlFor="priority">Prioridade</label>
      <select
        name="priority"
        id="priority"
        value={form.priority}
        onChange={handleChange}
        required
      >
        <option value="">Definir Prioridade</option>
        <option value="Baixa">Baixa</option>
        <option value="Média">Média</option>
        <option value="Alta">Alta</option>
      </select>

      {editTicket ? (
        ''
      ) : (
        <>
          <label htmlFor="status">Status Inicial</label>
          <input
            type="text"
            id="status"
            name="status"
            value={editTicket ? editTicket.status : 'Aberto'}
            readOnly
          />
        </>
      )}

      <button> {editTicket ? 'Salvar Aterações' : 'Abrir Chamado'}</button>
      {editTicket ? (
        <button
          type="button"
          onClick={() => {
            cancelEdit();
            setForm(initialForm);
          }}
        >
          Cancelar
        </button>
      ) : (
        ''
      )}
      {error && <p>{error}</p>}
    </form>
  );
};

export default TicketForm;
