import { useEffect, useState } from "react";

import Header from "../components/Header";
import IncidentForm from "../components/IncidentForm";
import IncidentList from "../components/IncidentList";
import Modal from "../components/Modal";
import Chat from "../components/Chat";

function Home() {
  const [incidents, setIncidents] = useState([]);
  const [modal, setModal] = useState(false);

  // NUEVO
  const [editingIncident, setEditingIncident] = useState(null);

  useEffect(() => {
    const data =
      JSON.parse(localStorage.getItem("incidents")) || [];

    setIncidents(data);
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "incidents",
      JSON.stringify(incidents)
    );
  }, [incidents]);

  // AGREGAR
  const addIncident = (incident) => {
    const newIncident = {
      ...incident,
      id: Date.now()
    };

    setIncidents((prev) => [...prev, newIncident]);

    setModal(true);

    setTimeout(() => {
      setModal(false);
    }, 2500);
  };

  // ELIMINAR
  const deleteIncident = (id) => {
    const updated = incidents.filter(
      (item) => item.id !== id
    );

    setIncidents(updated);
  };

  // ACTUALIZAR
  const updateIncident = (updatedIncident) => {
    const updated = incidents.map((incident) =>
      incident.id === updatedIncident.id
        ? updatedIncident
        : incident
    );

    setIncidents(updated);

    setEditingIncident(null);

    setModal(true);

    setTimeout(() => {
      setModal(false);
    }, 2500);
  };

  return (
    <div className="container">
      <Header />

      <IncidentForm
        addIncident={addIncident}
        editingIncident={editingIncident}
        updateIncident={updateIncident}
      />

      <IncidentList
        incidents={incidents}
        deleteIncident={deleteIncident}
        setEditingIncident={setEditingIncident}
      />

      <Chat />

      {modal && (
        <Modal
          message={
            editingIncident
              ? "Incidencia actualizada"
              : "Incidencia registrada correctamente"
          }
        />
      )}
    </div>
  );
}

export default Home;