function EventFilters({
  search,
  setSearch,
  city,
  setCity,
  skill,
  setSkill,
  cities,
  skills,
}) {
  return (
    <div className="event-filters">
      <input
        type="text"
        placeholder="Search events..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select value={city} onChange={(e) => setCity(e.target.value)}>
        <option value="">All Cities</option>

        {cities.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>

      <select value={skill} onChange={(e) => setSkill(e.target.value)}>
        <option value="">All Skills</option>

        {skills.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>
    </div>
  );
}

export default EventFilters;
