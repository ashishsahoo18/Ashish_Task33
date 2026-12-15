const FILTERS = [
    { key: "all", label: "All" },
    { key: "pending", label: "Pending" },
    { key: "completed", label: "Completed" },
];

export default function SearchFilterBar({
    searchQuery,
    onSearchChange,
    statusFilter,
    onStatusFilterChange,
    totalCount,
    completedCount,
}) {
    const pendingCount = totalCount - completedCount;

    return (
        <section className="controls card" aria-label="Search and filter tasks">
            <div className="search-wrapper">
                <input
                    type="search"
                    className="search-input"
                    placeholder="Search tasks by title or description..."
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    aria-label="Search tasks"
                />
                {searchQuery && (
                    <button
                        type="button"
                        className="btn-clear"
                        onClick={() => onSearchChange("")}
                        aria-label="Clear search"
                    >
                        Clear
                    </button>
                )}
            </div>

            <div className="controls-bottom">
                <div className="filter-pills" role="group" aria-label="Filter by status">
                    {FILTERS.map((filter) => (
                        <button
                            key={filter.key}
                            type="button"
                            className={`pill ${statusFilter === filter.key ? "pill-active" : ""}`}
                            onClick={() => onStatusFilterChange(filter.key)}
                        >
                            {filter.label}
                        </button>
                    ))}
                </div>

                <div className="stats" aria-live="polite">
                    <span>Showing: {totalCount}</span>
                    <span className="dot">•</span>
                    <span>Pending: {pendingCount}</span>
                    <span className="dot">•</span>
                    <span>Completed: {completedCount}</span>
                </div>
            </div>
        </section>
    );
}
