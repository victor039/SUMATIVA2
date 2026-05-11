function StatusBadge({ status }) {
  return (
    <span
      className={`status ${status
        .replace(" ", "")
        .toLowerCase()}`}
    >
      {status}
    </span>
  );
}

export default StatusBadge;