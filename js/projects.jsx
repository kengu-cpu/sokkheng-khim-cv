const { useState, useMemo } = React;

const PROJECTS = [
  { name: "GFTMS", desc: "General freight/task management system built as a team project with role-based workflows and a MySQL-backed data layer.", tags: ["Laravel", "PHP", "MySQL"] },
  { name: "Hotel Management System", desc: "Reservation and booking management system with a focus on usability, built around a clean UX/UI flow.", tags: ["MySQL", "UX/UI"] },
  { name: "Cisco Packet Tracer Network Project", desc: "Designed and configured a multi-department network topology: routing, VLANs, and IP addressing.", tags: ["Cisco Networking"] },
  { name: "Automatic Plant Watering System", desc: "Soil-moisture-triggered irrigation prototype using sensors and a microcontroller to automate watering.", tags: ["Arduino", "IoT"] },
  { name: "Student Information Management System", desc: "Console-based system for storing and managing student records with CRUD-style operations.", tags: ["C++"] },
  { name: "Moto Rental System", desc: "Application for tracking motorbike rentals, customers, and return schedules.", tags: ["Java"] },
  { name: "Java Swing Database System", desc: "Desktop application with a Swing GUI connected to a MySQL database for record management.", tags: ["Java", "MySQL"] },
  { name: "PWT 10.01 Data Analysis", desc: "Exploratory data analysis project cleaning and visualizing a dataset with Pandas.", tags: ["Python", "Pandas"] },
  { name: "E-commerce Response Time Analysis", desc: "Statistical study measuring and analyzing e-commerce site response times under different conditions.", tags: ["Python", "Statistics"] },
  { name: "Data Structures & Algorithms Collection", desc: "Collection of core DSA implementations and problem solutions written in C/C++.", tags: ["C", "C++"] },
];

function ProjectFilter() {
  const allTags = useMemo(() => {
    const t = new Set();
    PROJECTS.forEach(p => p.tags.forEach(tag => t.add(tag)));
    return ["All", ...Array.from(t).sort()];
  }, []);

  const [active, setActive] = useState("All");

  const visible = active === "All"
    ? PROJECTS
    : PROJECTS.filter(p => p.tags.includes(active));

  return (
    <div>
      <div className="d-flex flex-wrap gap-2 mb-4">
        {allTags.map(tag => (
          <button
            key={tag}
            className={"filter-chip" + (active === tag ? " active" : "")}
            onClick={() => setActive(tag)}
          >
            {tag}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <div className="empty-state">No projects match "{active}".</div>
      ) : (
        <div className="row g-3">
          {visible.map((p, i) => (
            <div className="col-md-6 col-lg-4" key={p.name}>
              <div className="project-card">
                <div className="project-index">{String(i + 1).padStart(2, "0")}</div>
                <h5>{p.name}</h5>
                <p>{p.desc}</p>
                <div className="project-tags">
                  {p.tags.map(tag => <span className="chip" key={tag}>{tag}</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("projects-root")).render(<ProjectFilter />);
