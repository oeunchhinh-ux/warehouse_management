import { useEffect, useMemo, useState } from 'react';

const labelMap = {
  overview: 'Dashboard',
  inventory: 'Inventory',
  purchases: 'Purchase tracking',
  expiry: 'Goods expiry',
  alerts: 'Low stock alerts',
  bill_sup: 'Supplier billing',
  bill_so: 'Stock-out billing',
  bill_int: 'Internal billing',
  users: 'User management',
  settings: 'Settings'
};

function Dashboard({ auth, data, loading, error, onLogout }) {
  const [section, setSection] = useState(auth?.firstView || 'overview');

  useEffect(() => {
    if (auth?.firstView) {
      setSection(auth.firstView);
    }
  }, [auth.role, auth.firstView]);

  const sectionData = useMemo(() => {
    return data?.views?.[section] || null;
  }, [data, section]);

  if (loading) {
    return <div className="dashboard-loading">Loading dashboard…</div>;
  }

  if (error) {
    return (
      <div className="dashboard-shell">
        <div className="dashboard-header">
          <h1>Dashboard</h1>
          <button className="button button-secondary" onClick={onLogout}>
            Sign out
          </button>
        </div>
        <div className="alert alert-error">{error}</div>
      </div>
    );
  }

  return (
    <div className="dashboard-shell">
      <div className="dashboard-header">
        <div>
          <div className="dashboard-badge">{auth.roleLabel}</div>
          <h1>Welcome, {auth.name}</h1>
          <p>Access level: {auth.roleLabel}</p>
        </div>
        <button className="button button-secondary" onClick={onLogout}>
          Sign out
        </button>
      </div>

      <div className="dashboard-content">
        <aside className="dashboard-nav">
          {data?.nav?.map((item) => (
            <button
              key={item}
              className={item === section ? 'nav-item active' : 'nav-item'}
              onClick={() => setSection(item)}
            >
              {labelMap[item] || item}
            </button>
          ))}
        </aside>

        <section className="dashboard-panel">
          <div className="panel-header">
            <div>
              <h2>{labelMap[section] || 'Section'}</h2>
              <p>{sectionData?.title || data?.overview?.heading}</p>
            </div>
          </div>

          <div className="metrics-grid">
            {data?.metrics?.map((metric) => (
              <div className="metric-card" key={metric.label}>
                <span>{metric.label}</span>
                <strong>{metric.value}</strong>
              </div>
            ))}
          </div>

          {sectionData?.details && (
            <div className="panel-copy">
              {sectionData.details.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          )}

          {sectionData?.cards && (
            <div className="card-grid">
              {sectionData.cards.map((card) => (
                <article className="info-card" key={card.label}>
                  <strong>{card.label}</strong>
                  <p>{card.message}</p>
                </article>
              ))}
            </div>
          )}

          {sectionData?.table && (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    {Object.keys(sectionData.table[0] || {}).map((column) => (
                      <th key={column}>{column.replace(/_/g, ' ').toUpperCase()}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sectionData.table.map((row, rowIndex) => (
                    <tr key={rowIndex}>
                      {Object.values(row).map((value, valueIndex) => (
                        <td key={valueIndex}>{value}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {!sectionData?.table && !sectionData?.cards && !sectionData?.details && (
            <div className="panel-copy">
              <p>This section is available and ready to display backend-driven content.</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default Dashboard;
