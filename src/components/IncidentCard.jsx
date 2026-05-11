import { FaTrash, FaEdit } from "react-icons/fa";

import PriorityBadge from "./PriorityBadge";
import StatusBadge from "./StatusBadge";

function IncidentCard({
  incident,
  deleteIncident,
  setEditingIncident
}) {
  return (
    <div className="card">
      <div className="card-top">
        <h3>{incident.title}</h3>

        <div className="actions">
          <button
            className="edit-btn"
            onClick={() =>
              setEditingIncident(incident)
            }
          >
            <FaEdit />
          </button>

          <button
            className="delete-btn"
            onClick={() =>
              deleteIncident(incident.id)
            }
          >
            <FaTrash />
          </button>
        </div>
      </div>

      <p>{incident.description}</p>

      <div className="info">
        <span>
          <strong>Tipo:</strong>
          {incident.type}
        </span>

        <span>
          <strong>Ubicación:</strong>
          {incident.location}
        </span>

        <span>
          <strong>Usuario:</strong>
          {incident.user}
        </span>

        <span>
          <strong>Fecha:</strong>
          {incident.date}
        </span>
      </div>

      <div className="badges">
        <PriorityBadge
          priority={incident.priority}
        />

        <StatusBadge
          status={incident.status}
        />
      </div>
    </div>
  );
}

export default IncidentCard;