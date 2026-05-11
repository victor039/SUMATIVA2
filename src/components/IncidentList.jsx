import IncidentCard from "./IncidentCard";

function IncidentList({
  incidents,
  deleteIncident,
  setEditingIncident
}) {
  return (
    <div className="list">
      {incidents.length === 0 ? (
        <p className="empty">
          No hay incidencias registradas
        </p>
      ) : (
        incidents.map((incident) => (
          <IncidentCard
            key={incident.id}
            incident={incident}
            deleteIncident={deleteIncident}
            setEditingIncident={setEditingIncident}
          />
        ))
      )}
    </div>
  );
}

export default IncidentList;