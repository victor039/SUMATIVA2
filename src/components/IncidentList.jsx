import IncidentCard from "./IncidentCard";

function IncidentList({ incidents, deleteIncident }) {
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
          />
        ))
      )}
    </div>
  );
}

export default IncidentList;