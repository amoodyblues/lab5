export default function Filter({
  showCompleted,
  showActive,
  onChangeCompleted,
  onChangeActive,
}) {
  return (
    <div className="filter">
      <label>
        <input
          type="checkbox"
          checked={showCompleted}
          onChange={(e) => onChangeCompleted(e.target.checked)}
        />
        Выполненные задачи
      </label>
      <label>
        <input
          type="checkbox"
          checked={showActive}
          onChange={(e) => onChangeActive(e.target.checked)}
        />
        Невыполненные задачи
      </label>
    </div>
  );
}
