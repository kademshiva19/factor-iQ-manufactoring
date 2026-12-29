import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  LayoutDashboard,
  Factory,
  ClipboardList,
  Package,
  ShieldCheck,
  Truck,
  FileText,
  BarChart3,
  Settings,
  Search,
  Bell,
  Plus,
  Menu,
  X,
  Activity,
  CheckCircle,
  AlertTriangle,
  Clock,
  Users,
  Wrench,
  TrendingUp,
  ChevronRight,
} from "lucide-react";

import "./style.css";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [menuOpen, setMenuOpen] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState("");

  const [projects, setProjects] = useState([
    {
      id: 1,
      name: "Production Line Optimization",
      owner: "John Smith",
      status: "In Progress",
      progress: 75,
    },
    {
      id: 2,
      name: "Quality Improvement Program",
      owner: "Sarah Johnson",
      status: "Completed",
      progress: 100,
    },
    {
      id: 3,
      name: "Supply Chain Automation",
      owner: "David Brown",
      status: "Planning",
      progress: 35,
    },
  ]);

  const [activities] = useState([
    {
      title: "Production target achieved",
      description: "Plant A achieved its daily production target.",
      time: "10 minutes ago",
      type: "success",
    },
    {
      title: "Quality inspection required",
      description: "New quality issue reported in Assembly Line 2.",
      time: "30 minutes ago",
      type: "warning",
    },
    {
      title: "Inventory updated",
      description: "Raw material inventory has been updated.",
      time: "1 hour ago",
      type: "info",
    },
  ]);

  const navigation = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Projects", icon: ClipboardList },
    { name: "Production", icon: Factory },
    { name: "Quality", icon: ShieldCheck },
    { name: "Supply Chain", icon: Truck },
    { name: "After Sales", icon: Wrench },
    { name: "Documents", icon: FileText },
    { name: "Analytics", icon: BarChart3 },
  ];

  const stats = [
    {
      title: "Total Production",
      value: "24,580",
      change: "+12.5%",
      icon: Factory,
      color: "blue",
    },
    {
      title: "Active Projects",
      value: projects.length,
      change: "+8.2%",
      icon: ClipboardList,
      color: "purple",
    },
    {
      title: "Quality Score",
      value: "96.8%",
      change: "+2.4%",
      icon: ShieldCheck,
      color: "green",
    },
    {
      title: "Pending Issues",
      value: "18",
      change: "-5.1%",
      icon: AlertTriangle,
      color: "orange",
    },
  ];

  function addProject(event) {
    event.preventDefault();

    const form = event.target;

    const newProject = {
      id: Date.now(),
      name: form.projectName.value,
      owner: form.owner.value,
      status: "Planning",
      progress: 0,
    };

    setProjects([...projects, newProject]);
    setShowModal(false);
    form.reset();
  }

  const filteredProjects = projects.filter((project) =>
    project.name.toLowerCase().includes(search.toLowerCase())
  );

  function renderDashboard() {
    return (
      <>
        <div className="page-heading">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome back! Here is your manufacturing overview.</p>
          </div>

          <button
            className="primary-button"
            onClick={() => setShowModal(true)}
          >
            <Plus size={18} />
            New Project
          </button>
        </div>

        <div className="stats-grid">
          {stats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <div className="stat-card" key={index}>
                <div className={`stat-icon ${stat.color}`}>
                  <Icon size={23} />
                </div>

                <p>{stat.title}</p>
                <h2>{stat.value}</h2>

                <span className="positive">
                  <TrendingUp size={14} />
                  {stat.change} from last month
                </span>
              </div>
            );
          })}
        </div>

        <div className="dashboard-grid">
          <div className="panel production-panel">
            <div className="panel-heading">
              <div>
                <h3>Production Overview</h3>
                <p>Monthly production performance</p>
              </div>

              <span className="status-badge success">On Track</span>
            </div>

            <div className="production-number">
              <h2>24,580</h2>
              <span>Units Produced</span>
            </div>

            <div className="progress-label">
              <span>Monthly Target</span>
              <strong>82%</strong>
            </div>

            <div className="progress-bar">
              <div style={{ width: "82%" }}></div>
            </div>

            <div className="production-footer">
              <div>
                <span>Target</span>
                <strong>30,000 Units</strong>
              </div>

              <div>
                <span>Remaining</span>
                <strong>5,420 Units</strong>
              </div>
            </div>
          </div>

          <div className="panel">
            <div className="panel-heading">
              <div>
                <h3>Quick Overview</h3>
                <p>Factory performance</p>
              </div>
              <Activity size={21} />
            </div>

            <div className="quick-item">
              <div className="quick-icon green">
                <CheckCircle />
              </div>
              <div>
                <strong>Quality Inspections</strong>
                <p>142 completed</p>
              </div>
            </div>

            <div className="quick-item">
              <div className="quick-icon orange">
                <Clock />
              </div>
              <div>
                <strong>Pending Tasks</strong>
                <p>18 tasks remaining</p>
              </div>
            </div>

            <div className="quick-item">
              <div className="quick-icon blue">
                <Users />
              </div>
              <div>
                <strong>Active Employees</strong>
                <p>248 employees</p>
              </div>
            </div>
          </div>
        </div>

        <div className="panel">
          <div className="panel-heading">
            <div>
              <h3>Recent Projects</h3>
              <p>Track your latest manufacturing projects</p>
            </div>

            <button
              className="text-button"
              onClick={() => setActivePage("Projects")}
            >
              View All <ChevronRight size={16} />
            </button>
          </div>

          {renderProjectTable(projects.slice(0, 3))}
        </div>

        <div className="panel">
          <div className="panel-heading">
            <div>
              <h3>Recent Activities</h3>
              <p>Latest updates from your factory</p>
            </div>
          </div>

          {activities.map((activity, index) => (
            <div className="activity-item" key={index}>
              <div className={`activity-dot ${activity.type}`}></div>

              <div className="activity-content">
                <strong>{activity.title}</strong>
                <p>{activity.description}</p>
                <small>{activity.time}</small>
              </div>
            </div>
          ))}
        </div>
      </>
    );
  }

  function renderProjectTable(data) {
    return (
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Project Name</th>
              <th>Project Owner</th>
              <th>Status</th>
              <th>Progress</th>
            </tr>
          </thead>

          <tbody>
            {data.map((project) => (
              <tr key={project.id}>
                <td>
                  <strong>{project.name}</strong>
                </td>

                <td>{project.owner}</td>

                <td>
                  <span
                    className={`status-badge ${
                      project.status === "Completed"
                        ? "success"
                        : project.status === "In Progress"
                        ? "info"
                        : "warning"
                    }`}
                  >
                    {project.status}
                  </span>
                </td>

                <td>
                  <div className="table-progress">
                    <div className="progress-bar">
                      <div
                        style={{ width: `${project.progress}%` }}
                      ></div>
                    </div>
                    <span>{project.progress}%</span>
                  </div>
                </td>
              </tr>
            ))}

            {data.length === 0 && (
              <tr>
                <td colSpan="4">No projects found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    );
  }

  function renderProjects() {
    return (
      <>
        <div className="page-heading">
          <div>
            <h1>Projects</h1>
            <p>Manage and track manufacturing projects.</p>
          </div>

          <button
            className="primary-button"
            onClick={() => setShowModal(true)}
          >
            <Plus size={18} />
            Add Project
          </button>
        </div>

        <div className="panel">
          <div className="panel-heading">
            <div>
              <h3>All Projects</h3>
              <p>{projects.length} projects available</p>
            </div>

            <input
              className="search-input"
              placeholder="Search projects..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          {renderProjectTable(filteredProjects)}
        </div>
      </>
    );
  }

  function renderProduction() {
    return (
      <>
        <PageHeading
          title="Production"
          description="Monitor production operations and performance."
        />

        <div className="stats-grid">
          <StatCard title="Total Units" value="24,580" icon={Factory} />
          <StatCard title="Efficiency" value="94.5%" icon={Activity} />
          <StatCard title="Active Lines" value="12" icon={Settings} />
          <StatCard title="Downtime" value="2.4 hrs" icon={Clock} />
        </div>

        <div className="panel">
          <h3>Production Line Status</h3>

          {[
            ["Assembly Line 1", "Running", 90],
            ["Assembly Line 2", "Running", 75],
            ["Packaging Line", "Maintenance", 35],
            ["Quality Testing Line", "Running", 85],
          ].map((line, index) => (
            <div className="line-item" key={index}>
              <div className="line-heading">
                <strong>{line[0]}</strong>
                <span>{line[1]}</span>
              </div>

              <div className="progress-bar">
                <div style={{ width: `${line[2]}%` }}></div>
              </div>
            </div>
          ))}
        </div>
      </>
    );
  }

  function renderQuality() {
    return (
      <>
        <PageHeading
          title="Quality Management"
          description="Monitor inspections, defects and corrective actions."
        />

        <div className="stats-grid">
          <StatCard title="Quality Score" value="96.8%" icon={ShieldCheck} />
          <StatCard title="Inspections" value="142" icon={CheckCircle} />
          <StatCard title="Open NCRs" value="08" icon={AlertTriangle} />
          <StatCard title="CAPA Actions" value="15" icon={ClipboardList} />
        </div>

        <div className="panel">
          <h3>Quality Management Activities</h3>

          <div className="quick-item">
            <CheckCircle className="green-text" />
            <div>
              <strong>Quality Inspections</strong>
              <p>Track product inspection records.</p>
            </div>
          </div>

          <div className="quick-item">
            <AlertTriangle className="orange-text" />
            <div>
              <strong>Non-Conformance Reports</strong>
              <p>Record and investigate quality issues.</p>
            </div>
          </div>

          <div className="quick-item">
            <ClipboardList />
            <div>
              <strong>Corrective and Preventive Actions</strong>
              <p>Track corrective actions and resolutions.</p>
            </div>
          </div>
        </div>
      </>
    );
  }

  function renderSupplyChain() {
    return (
      <>
        <PageHeading
          title="Supply Chain"
          description="Manage inventory, suppliers and material availability."
        />

        <div className="stats-grid">
          <StatCard title="Total Inventory" value="8,450" icon={Package} />
          <StatCard title="Active Suppliers" value="48" icon={Truck} />
          <StatCard title="Purchase Orders" value="126" icon={ClipboardList} />
          <StatCard title="Low Stock Items" value="12" icon={AlertTriangle} />
        </div>

        <div className="panel">
          <h3>Supply Chain Operations</h3>
          <p>Inventory and supplier management overview.</p>

          <div className="quick-item">
            <Package />
            <div>
              <strong>Inventory Management</strong>
              <p>Monitor available raw materials and finished goods.</p>
            </div>
          </div>

          <div className="quick-item">
            <Truck />
            <div>
              <strong>Supplier Management</strong>
              <p>Manage supplier information and deliveries.</p>
            </div>
          </div>
        </div>
      </>
    );
  }

  function renderAfterSales() {
    return (
      <>
        <PageHeading
          title="After Sales"
          description="Manage customer support, repairs and warranties."
        />

        <div className="stats-grid">
          <StatCard title="Open Tickets" value="24" icon={ClipboardList} />
          <StatCard title="Repairs" value="18" icon={Wrench} />
          <StatCard title="Warranty Claims" value="12" icon={ShieldCheck} />
          <StatCard title="Resolved Issues" value="156" icon={CheckCircle} />
        </div>

        <div className="panel">
          <h3>After Sales Operations</h3>

          <div className="quick-item">
            <Users />
            <div>
              <strong>Customer Support</strong>
              <p>Track customer complaints and support tickets.</p>
            </div>
          </div>

          <div className="quick-item">
            <Wrench />
            <div>
              <strong>Repair Management</strong>
              <p>Manage product repairs and service requests.</p>
            </div>
          </div>

          <div className="quick-item">
            <ShieldCheck />
            <div>
              <strong>Warranty Management</strong>
              <p>Track warranty registrations and claims.</p>
            </div>
          </div>
        </div>
      </>
    );
  }

  function renderDocuments() {
    return (
      <>
        <PageHeading
          title="Documents"
          description="Access manufacturing documents and records."
        />

        <div className="panel">
          <h3>Document Management</h3>

          {[
            "Manufacturing Process Guidelines",
            "Quality Inspection Checklist",
            "Safety and Compliance Policy",
            "Supplier Documentation",
          ].map((document, index) => (
            <div className="document-item" key={index}>
              <FileText size={20} />
              <span>{document}</span>
              <span className="document-type">PDF</span>
            </div>
          ))}
        </div>
      </>
    );
  }

  function renderAnalytics() {
    return (
      <>
        <PageHeading
          title="Analytics"
          description="Review manufacturing performance indicators."
        />

        <div className="stats-grid">
          <StatCard title="Production Growth" value="+12.5%" icon={TrendingUp} />
          <StatCard title="Quality Score" value="96.8%" icon={ShieldCheck} />
          <StatCard title="Efficiency" value="94.5%" icon={Activity} />
          <StatCard title="Customer Satisfaction" value="92%" icon={Users} />
        </div>

        <div className="panel">
          <h3>Performance Summary</h3>
          <p>
            Production performance, quality, operational efficiency and
            customer satisfaction metrics.
          </p>
        </div>
      </>
    );
  }

  function renderPage() {
    switch (activePage) {
      case "Dashboard":
        return renderDashboard();
      case "Projects":
        return renderProjects();
      case "Production":
        return renderProduction();
      case "Quality":
        return renderQuality();
      case "Supply Chain":
        return renderSupplyChain();
      case "After Sales":
        return renderAfterSales();
      case "Documents":
        return renderDocuments();
      case "Analytics":
        return renderAnalytics();
      default:
        return renderDashboard();
    }
  }

  return (
    <div className="app">
      {menuOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setMenuOpen(false)}
        ></div>
      )}

      <aside className={`sidebar ${menuOpen ? "open" : ""}`}>
        <div className="brand">
          <div className="brand-icon">
            <Factory size={25} />
          </div>

          <div>
            <h2>FactoryIQ</h2>
            <span>Manufacturing Excellence</span>
          </div>

          <button
            className="close-menu"
            onClick={() => setMenuOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <div className="sidebar-label">MAIN MENU</div>

        <nav>
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`nav-item ${
                  activePage === item.name ? "active" : ""
                }`}
                onClick={() => {
                  setActivePage(item.name);
                  setMenuOpen(false);
                }}
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <button className="nav-item">
            <Settings size={19} />
            <span>Settings</span>
          </button>

          <div className="profile">
            <div className="avatar">AD</div>
            <div>
              <strong>Admin User</strong>
              <span>Administrator</span>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <button
            className="menu-button"
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={23} />
          </button>

          <div className="breadcrumb">
            <span>FactoryIQ</span>
            <ChevronRight size={15} />
            <strong>{activePage}</strong>
          </div>

          <div className="topbar-right">
            <label className="global-search">
              <Search size={17} />
              <input
                placeholder="Search..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </label>

            <button className="notification-button">
              <Bell size={20} />
              <span></span>
            </button>

            <div className="top-avatar">AD</div>
          </div>
        </header>

        <section className="content">
          {renderPage()}
        </section>

        <footer className="footer">
          © 2026 FactoryIQ. Manufacturing Excellence Portal.
        </footer>
      </main>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-heading">
              <div>
                <h2>Create New Project</h2>
                <p>Add a manufacturing project.</p>
              </div>

              <button onClick={() => setShowModal(false)}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={addProject}>
              <label>Project Name</label>
              <input
                name="projectName"
                placeholder="Enter project name"
                required
              />

              <label>Project Owner</label>
              <input
                name="owner"
                placeholder="Enter project owner"
                required
              />

              <div className="modal-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="primary-button">
                  Create Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function PageHeading({ title, description }) {
  return (
    <div className="page-heading">
      <div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon: Icon }) {
  return (
    <div className="stat-card">
      <div className="stat-icon blue">
        <Icon size={23} />
      </div>

      <p>{title}</p>
      <h2>{value}</h2>
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
