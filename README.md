import { useState, useMemo } from "react";
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from "recharts";

const monthlyData = [
  { month: "Jan", revenue: 42000, units: 320, target: 40000, profit: 12600 },
  { month: "Feb", revenue: 38000, units: 290, target: 40000, profit: 11400 },
  { month: "Mar", revenue: 51000, units: 410, target: 45000, profit: 15300 },
  { month: "Apr", revenue: 47000, units: 375, target: 45000, profit: 14100 },
  { month: "May", revenue: 53000, units: 430, target: 50000, profit: 15900 },
  { month: "Jun", revenue: 61000, units: 490, target: 55000, profit: 18300 },
  { month: "Jul", revenue: 58000, units: 465, target: 55000, profit: 17400 },
  { month: "Aug", revenue: 65000, units: 520, target: 60000, profit: 19500 },
  { month: "Sep", revenue: 72000, units: 576, target: 65000, profit: 21600 },
  { month: "Oct", revenue: 69000, units: 550, target: 65000, profit: 20700 },
  { month: "Nov", revenue: 78000, units: 624, target: 70000, profit: 23400 },
  { month: "Dec", revenue: 91000, units: 728, target: 75000, profit: 27300 },
];

const categoryData = [
  { name: "Electronics", value: 38, color: "#3266ad" },
  { name: "Apparel", value: 24, color: "#1d9e75" },
  { name: "Home & Living", value: 19, color: "#ba7517" },
  { name: "Books", value: 11, color: "#d4537e" },
  { name: "Other", value: 8, color: "#888780" },
];

const regionData = [
  { region: "North", q1: 31000, q2: 47000, q3: 59000, q4: 71000 },
  { region: "South", q1: 28000, q2: 43000, q3: 55000, q4: 64000 },
  { region: "East", q1: 22000, q2: 35000, q3: 44000, q4: 53000 },
  { region: "West", q1: 19000, q2: 31000, q3: 40000, q4: 49000 },
];

const topProducts = [
  { name: "Pro Wireless Headphones", sales: 1240, revenue: 186000, growth: 18.4 },
  { name: "Smart Watch Series 5", sales: 980, revenue: 147000, growth: 12.1 },
  { name: "Laptop Stand Deluxe", sales: 870, revenue: 52200, growth: 9.7 },
  { name: "USB-C Hub 7-in-1", sales: 760, revenue: 30400, growth: 22.3 },
  { name: "Mechanical Keyboard", sales: 640, revenue: 96000, growth: -3.2 },
];

const fmt = (n) => "$" + (n >= 1000 ? (n / 1000).toFixed(0) + "k" : n);
const fmtFull = (n) => "$" + n.toLocaleString();
const pct = (n) => (n > 0 ? "+" : "") + n.toFixed(1) + "%";

const KPI = ({ label, value, sub, up }) => (
  <div style={{
    background: "var(--color-background-secondary)",
    borderRadius: "var(--border-radius-md)",
    padding: "1rem",
    minWidth: 0,
  }}>
    <p style={{ fontSize: 13, color: "var(--color-text-secondary)", margin: "0 0 4px" }}>{label}</p>
    <p style={{ fontSize: 22, fontWeight: 500, margin: "0 0 4px", color: "var(--color-text-primary)" }}>{value}</p>
    <p style={{
      fontSize: 12,
      margin: 0,
      color: up === true ? "#0f6e56" : up === false ? "#993c1d" : "var(--color-text-secondary)",
    }}>{sub}</p>
  </div>
);

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: "var(--color-background-primary)",
      border: "0.5px solid var(--color-border-tertiary)",
      borderRadius: "var(--border-radius-md)",
      padding: "10px 14px",
      fontSize: 13,
    }}>
      <p style={{ fontWeight: 500, marginBottom: 6, color: "var(--color-text-primary)" }}>{label}</p>
      {payload.map((p) => (
        <p key={p.name} style={{ color: p.color, margin: "2px 0" }}>
          {p.name}: {typeof p.value === "number" && p.value > 999 ? fmtFull(p.value) : p.value}
        </p>
      ))}
    </div>
  );
};

export default function SalesDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedYear, setSelectedYear] = useState("2024");

  const totals = useMemo(() => ({
    revenue: monthlyData.reduce((s, d) => s + d.revenue, 0),
    units: monthlyData.reduce((s, d) => s + d.units, 0),
    profit: monthlyData.reduce((s, d) => s + d.profit, 0),
    target: monthlyData.reduce((s, d) => s + d.target, 0),
  }), []);

  const tabs = ["overview", "products", "regions", "categories"];

  return (
    <div style={{ fontFamily: "var(--font-sans)", padding: "1.5rem 1rem", maxWidth: 860, margin: "0 auto" }}>
      <h2 className="sr-only">Sales Performance Dashboard</h2>

      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.5rem", flexWrap: "wrap", gap: 12 }}>
        <div>
          <p style={{ fontSize: 11, fontWeight: 500, color: "var(--color-text-secondary)", letterSpacing: "0.08em", textTransform: "uppercase", margin: "0 0 4px" }}>Annual Performance</p>
          <h1 style={{ fontSize: 22, fontWeight: 500, margin: 0, color: "var(--color-text-primary)" }}>Sales Dashboard</h1>
        </div>
        <select
          value={selectedYear}
          onChange={(e) => setSelectedYear(e.target.value)}
          style={{ fontSize: 13 }}
        >
          <option value="2024">FY 2024</option>
          <option value="2023">FY 2023</option>
          <option value="2022">FY 2022</option>
        </select>
      </div>

      {/* KPIs */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 12, marginBottom: "1.5rem" }}>
        <KPI label="Total Revenue" value={fmt(totals.revenue)} sub="↑ 14.2% vs last year" up={true} />
        <KPI label="Units Sold" value={totals.units.toLocaleString()} sub="↑ 8.7% vs last year" up={true} />
        <KPI label="Gross Profit" value={fmt(totals.profit)} sub="Margin: 30%" up={true} />
        <KPI label="Target Hit Rate" value={Math.round((totals.revenue / totals.target) * 100) + "%"} sub="Exceeded annual target" up={true} />
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 4, marginBottom: "1.25rem", borderBottom: "0.5px solid var(--color-border-tertiary)", paddingBottom: 0 }}>
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setActiveTab(t)}
            style={{
              background: "none",
              border: "none",
              borderBottom: activeTab === t ? "2px solid var(--color-text-primary)" : "2px solid transparent",
              padding: "8px 14px",
              fontSize: 13,
              fontWeight: activeTab === t ? 500 : 400,
              color: activeTab === t ? "var(--color-text-primary)" : "var(--color-text-secondary)",
              cursor: "pointer",
              textTransform: "capitalize",
              borderRadius: 0,
            }}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {activeTab === "overview" && (
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          <div style={{ background: "var(--color-background-primary)", border: "0.5px solid var(--color-border-tertiary)", borderRadius: "var(--border-radius-lg)", padding: "1rem 1.25rem" }}>
            <p style={{ fontSize: 13, fontWeight: 500, margin: "0 0 1rem", color: "var(--color-text-secondary)" }}>Monthly revenue vs target</p>
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={monthlyData} margin={{ top: 4, right: 8, bottom: 0, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(128,128,128,0.15)" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tickFormatter={fmt} tick={{ fontSize: 12 }} width={48} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Line type="monotone" dataKey="revenue" stroke="#3266ad" strokeWidth={2} dot={false} name="Revenue" />
                <Line type="monotone" dataKey="target" stroke="#888780" strokeWidth={1.5} strokeDasharray="4 3" dot={false} name="Target" />
                <Line type="monotone" dataKey="profit" stroke="#1d9e75" strokeWidth={2} dot={false} name="Profit" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div style={{ background: "var(--color-background-primary)", border: "0.5px solid var(--color-border-tertiary)", borderRadius: "var(--border-radius-lg)", padding: "1rem 1.25rem" }}>
            <p style={{ fontSize: 13, fontWeight: 500, margin: "0 0 1rem", color: "var(--color-text-secondary)" }}>Monthly units sold</p>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={monthlyData} margin={{ top: 4, right: 8, bottom: 0, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(128,128,128,0.15)" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} width={40} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="units" fill="#3266ad" radius={[3, 3, 0, 0]} name="Units" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Products Tab */}
      {activeTab === "products" && (
        <div style={{ background: "var(--color-background-primary)", border: "0.5px solid var(--color-border-tertiary)", borderRadius: "var(--border-radius-lg)", padding: "1rem 1.25rem" }}>
          <p style={{ fontSize: 13, fontWeight: 500, margin: "0 0 1rem", color: "var(--color-text-secondary)" }}>Top 5 products by revenue</p>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead>
                <tr>
                  {["Product", "Units Sold", "Revenue", "YoY Growth"].map((h) => (
                    <th key={h} style={{ textAlign: "left", padding: "8px 12px", color: "var(--color-text-secondary)", fontWeight: 500, borderBottom: "0.5px solid var(--color-border-tertiary)", whiteSpace: "nowrap" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {topProducts.map((p, i) => (
                  <tr key={i} style={{ borderBottom: "0.5px solid var(--color-border-tertiary)" }}>
                    <td style={{ padding: "10px 12px", color: "var(--color-text-primary)", fontWeight: 500 }}>{p.name}</td>
                    <td style={{ padding: "10px 12px", color: "var(--color-text-secondary)" }}>{p.sales.toLocaleString()}</td>
                    <td style={{ padding: "10px 12px", color: "var(--color-text-primary)" }}>{fmtFull(p.revenue)}</td>
                    <td style={{ padding: "10px 12px" }}>
                      <span style={{
                        fontSize: 12,
                        fontWeight: 500,
                        padding: "3px 8px",
                        borderRadius: "var(--border-radius-md)",
                        background: p.growth > 0 ? "#e1f5ee" : "#fcebeb",
                        color: p.growth > 0 ? "#0f6e56" : "#a32d2d",
                      }}>
                        {pct(p.growth)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Regions Tab */}
      {activeTab === "regions" && (
        <div style={{ background: "var(--color-background-primary)", border: "0.5px solid var(--color-border-tertiary)", borderRadius: "var(--border-radius-lg)", padding: "1rem 1.25rem" }}>
          <p style={{ fontSize: 13, fontWeight: 500, margin: "0 0 1rem", color: "var(--color-text-secondary)" }}>Quarterly revenue by region</p>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={regionData} margin={{ top: 4, right: 8, bottom: 0, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(128,128,128,0.15)" />
              <XAxis dataKey="region" tick={{ fontSize: 12 }} />
              <YAxis tickFormatter={fmt} tick={{ fontSize: 12 }} width={48} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="q1" fill="#b5d4f4" name="Q1" />
              <Bar dataKey="q2" fill="#378add" name="Q2" />
              <Bar dataKey="q3" fill="#185fa5" name="Q3" />
              <Bar dataKey="q4" fill="#0c447c" name="Q4" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Categories Tab */}
      {activeTab === "categories" && (
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          <div style={{ background: "var(--color-background-primary)", border: "0.5px solid var(--color-border-tertiary)", borderRadius: "var(--border-radius-lg)", padding: "1rem 1.25rem" }}>
            <p style={{ fontSize: 13, fontWeight: 500, margin: "0 0 1rem", color: "var(--color-text-secondary)" }}>Revenue share by category</p>
            <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", flexWrap: "wrap" }}>
              <ResponsiveContainer width={220} height={220}>
                <PieChart>
                  <Pie data={categoryData} cx="50%" cy="50%" innerRadius={55} outerRadius={90} dataKey="value" paddingAngle={2}>
                    {categoryData.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v) => v + "%"} />
                </PieChart>
              </ResponsiveContainer>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {categoryData.map((c) => (
                  <div key={c.name} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13 }}>
                    <span style={{ width: 10, height: 10, borderRadius: 2, background: c.color, flexShrink: 0 }}></span>
                    <span style={{ color: "var(--color-text-primary)", minWidth: 110 }}>{c.name}</span>
                    <span style={{ fontWeight: 500, color: "var(--color-text-primary)" }}>{c.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <p style={{ fontSize: 11, color: "var(--color-text-secondary)", marginTop: "1.5rem", textAlign: "center" }}>
        Sample data for BBA Business Analysis project · Built with React + Recharts
      </p>
    </div>
  );
}

