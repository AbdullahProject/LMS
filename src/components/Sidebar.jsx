function Sidebar({
  days,
  openDay,
  openResourcesDay,
  activeDay,
  onDaySelect,
  onVideoSelect,
  onResourceToggle,
  selectedVideoIndex,
}) {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-title-row">
          <div>
            <h2>AI Course </h2>
            <p>66 Days of lessons</p>
          </div>
        </div>
      </div>

      <nav className="day-list">
        {days.map((day) => {
          const isOpen = openDay === day.id;
          const isResourcesOpen = openResourcesDay === day.id;

          return (
            <div key={day.id} className={`day-card ${activeDay === day.id ? 'active' : ''}`}>
              <button className="day-toggle" onClick={() => onDaySelect(day.id)}>
                <span>Day {day.dayNumber}</span>
                <span className="toggle-icon">{isOpen ? '−' : '+'}</span>
              </button>

              {isOpen && (
                <>
                  <div className="video-list">
                    {day.videos.map((video, index) => (
                      <button
                        key={video.id}
                        className={`video-item ${selectedVideoIndex === index && activeDay === day.id ? 'selected' : ''}`}
                        onClick={() => onVideoSelect(day.id, index)}
                      >
                        <span className="video-dot" />
                        <span>{video.title}</span>
                      </button>
                    ))}
                  </div>

                  <div className="resource-panel">
                    <button
                      className="resource-toggle"
                      onClick={(event) => {
                        event.stopPropagation();
                        if (!isOpen) {
                          onDaySelect(day.id);
                        }
                        onResourceToggle(day.id);
                      }}
                    >
                      <span>Resources</span>
                      <span className="resource-toggle-icon">{isResourcesOpen ? '▾' : '▸'}</span>
                    </button>

                    {isResourcesOpen && (
                      <div className="resource-list">
                        {day.resources.map((resource) => (
                          <a
                            key={resource.id}
                            className="resource-item"
                            href={resource.link}
                            target="_blank"
                            rel="noreferrer"
                          >
                            <span className="resource-badge">{resource.type}</span>
                            <span className="resource-text">
                              <strong>{resource.title}</strong>
                              <small>Open resource</small>
                            </span>
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          );
        })}
      </nav>
    </aside>
  );
}

export default Sidebar;
