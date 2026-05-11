import { useEffect, useState } from "react";

import Header from "../components/Header";
import IncidentForm from "../components/IncidentForm";
import IncidentList from "../components/IncidentList";
import Modal from "../components/Modal";
import Chat from "../components/Chat";

function Home() {
  const [incidents, setIncidents] = useState([]);
  const [modal, setModal] = useState(false);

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

  const deleteIncident = (id) => {
    const updated = incidents.filter(
      (item) => item.id !== id
    );

    setIncidents(updated);
  };

  return (
    <div className="container">
      <Header />

      <IncidentForm addIncident={addIncident} />

      <IncidentList
        incidents={incidents}
        deleteIncident={deleteIncident}
      />

      <Chat />

      {modal && (
        <Modal message="Incidencia registrada correctamente" />
      )}
    </div>
  );
}

export default Home;