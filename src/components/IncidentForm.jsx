import { useState, useEffect } from "react";

function IncidentForm({
  addIncident,
  editingIncident,
  updateIncident
}) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    type: "Software",
    location: "",
    user: "",
    priority: "Media",
    date: "",
    status: "Reportado"
  });

  useEffect(() => {
    if (editingIncident) {
      setForm(editingIncident);
    }
  }, [editingIncident]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.title ||
      !form.description ||
      !form.location ||
      !form.user
    ) {
      alert("Completa todos los campos");
      return;
    }

    if (editingIncident) {
      updateIncident(form);
    } else {
      addIncident(form);
    }

    setForm({
      title: "",
      description: "",
      type: "Software",
      location: "",
      user: "",
      priority: "Media",
      date: "",
      status: "Reportado"
    });
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        type="text"
        name="title"
        placeholder="Título del problema"
        value={form.title}
        onChange={handleChange}
        required
      />

      <textarea
        name="description"
        placeholder="Descripción del problema"
        value={form.description}
        onChange={handleChange}
        required
      />

      <select
        name="type"
        value={form.type}
        onChange={handleChange}
      >
        <option>Software</option>
        <option>Hardware</option>
        <option>Red</option>
        <option>Servidor</option>
      </select>

      <input
        type="text"
        name="location"
        placeholder="Ubicación"
        value={form.location}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="user"
        placeholder="Usuario"
        value={form.user}
        onChange={handleChange}
        required
      />

      <select
        name="priority"
        value={form.priority}
        onChange={handleChange}
      >
        <option>Baja</option>
        <option>Media</option>
        <option>Alta</option>
      </select>

      <input
        type="date"
        name="date"
        value={form.date}
        onChange={handleChange}
        required
      />

      <select
        name="status"
        value={form.status}
        onChange={handleChange}
      >
        <option>Reportado</option>
        <option>En proceso</option>
        <option>Resuelto</option>
      </select>

      <button type="submit">
        {editingIncident
          ? "Actualizar Incidencia"
          : "Registrar Incidencia"}
      </button>
    </form>
  );
}

export default IncidentForm;