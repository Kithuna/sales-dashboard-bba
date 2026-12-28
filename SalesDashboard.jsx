
import { useState } from "react";
import {
  ResponsiveContainer,
  LineChart, Line, BarChart, Bar,
  PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid,
  Tooltip, Legend
} from "recharts";

import {
  LayoutDashboard, ShoppingBag, Users,
  Globe, TrendingUp, DollarSign,
  Package, Menu
} from "lucide-react";

import "./App.css";

const monthlyData = [
  { month: "Jan", revenue: 42000, profit: 12000, orders: 320 },
  { month: "Feb", revenue: 48000, profit: 14500, orders: 350 },
  { month: "Mar", revenue: 45000, profit: 13000, orders: 335 },
  { month: "Apr", revenue: 55000, profit: 18000, orders: 410 },
  { month: "May", revenue: 61000, profit: 21000, orders: 450 },
  { month: "Jun", revenue: 58000, profit: 19500, orders: 430 },
  { month: "Jul", revenue: 68000, profit: 25000, orders: 510 },
  { month: "Aug", revenue: 72000, profit: 28000, orders: 550 },
  { month: "Sep", revenue: 65000, profit: 23000, orders: 490 },
  { month: "Oct", revenue: 79000, profit: 31000, orders: 590 },
  { month: "Nov", revenue: 85000, profit: 35000, orders: 650 },
  { month: "Dec", revenue: 95000, profit: 42000, orders: 720 }
];

const products = [
  { name: "Smartphones", sales: 92000 },
  { name: "Laptops", sales: 78000 },
  { name: "Accessories", sales: 65000 },
  { name: "Tablets", sales: 54000 },
  { name: "Smart Watches", sales: 42000 }
];

const regions = [
  { region: "North America", sales: 125000 },
  { region: "Europe", sales: 98000 },
  { region: "Asia", sales: 145000 },
  { region: "South America", sales: 62000 },
  { region: "Africa", sales: 43000 }
];

const categories = [
  { name: "Electronics", value: 45 },
  { name: "Fashion", value: 25 },
  { name: "Home", value: 18 },
  { name: "Others", value: 12 }
];

const colors = ["#8b5cf6", "#06b6d4", "#10b981", "#f59e0b"];

function formatMoney(value) {
  return "$" + value.toLocaleString("en-US");
}

function StatCard({ title, value, change, icon: Icon }) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <span>{title}</span>
        <Icon size={21} />
      </div>
      <h2>{value}</h2>
      <p className="positive">↗ {change} compared with previous period</p>
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState("Overview");
  const [year, setYear] = useState("2025");

  const revenue = monthlyData.reduce((sum, item) => sum + item.revenue, 0);
  const profit = monthlyData.reduce((sum, item) => sum + item.profit, 0);
  const orders = monthlyData.reduce((sum, item) => sum + item.orders, 0);

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">R</div>
          <div>
            <h2>RetailPulse</h2>
            <span>INTELLIGENCE</span>
          </div>
        </div>

        <p className="menu-label">WORKSPACE</p>

        {[
          ["Overview", LayoutDashboard],
          ["Products", ShoppingBag],
          ["Customers", Users],
          ["Regions", Globe]
        ].map(([name, Icon]) => (
          <button
            key={name}
            className={`nav-item ${activeTab === name ? "active" : ""}`}
            onClick={() => setActiveTab(name)}
          >
            <Icon size={19} />
            {name}
          </button>
        ))}

        <div className="sidebar-bottom">
          <TrendingUp size={20} />
          <span>Retail Analytics Platform</span>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <span className="eyebrow">BUSINESS INTELLIGENCE</span>
            <h1>{activeTab} Dashboard</h1>
          </div>

          <select value={year} onChange={(e) => setYear(e.target.value)}>
            <option value="2025">2025</option>
            <option value="2024">2024</option>
            <option value="2023">2023</option>
          </select>
        </header>

        <section className="welcome">
          <div>
            <h2>Global Retail Performance</h2>
            <p>Monitor business performance and discover valuable insights.</p>
          </div>
          <span className="live">● DEMO DATA</span>
        </section>

        <section className="stats-grid">
          <StatCard
            title="Total Revenue"
            value={formatMoney(revenue)}
            change="+18.6%"
            icon={DollarSign}
          />
          <StatCard
            title="Total Profit"
            value={formatMoney(profit)}
            change="+12.4%"
            icon={TrendingUp}
          />
          <StatCard
            title="Total Orders"
            value={orders.toLocaleString()}
            change="+15.2%"
            icon={ShoppingBag}
          />
          <StatCard
            title="Products"
            value="331"
            change="+8.3%"
            icon={Package}
          />
        </section>

        {activeTab === "Overview" && (
          <>
            <section className="chart-grid">
              <div className="panel large-panel">
                <div className="panel-heading">
                  <div>
                    <h3>Revenue & Profit Trends</h3>
                    <p>Monthly financial performance</p>
                  </div>
                  <span className="tag">12 MONTHS</span>
                </div>

                <ResponsiveContainer width="100%" height={290}>
                  <LineChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#293047" />
                    <XAxis dataKey="month" stroke="#929bb2" />
                    <YAxis stroke="#929bb2" />
                    <Tooltip
                      contentStyle={{
                        background: "#171e30",
                        border: "1px solid #303b54",
                        borderRadius: "10px"
                      }}
                    />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="revenue"
                      stroke="#8b5cf6"
                      strokeWidth={3}
                      name="Revenue"
                    />
                    <Line
                      type="monotone"
                      dataKey="profit"
                      stroke="#06b6d4"
                      strokeWidth={3}
                      name="Profit"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="panel">
                <div className="panel-heading">
                  <div>
                    <h3>Category Share</h3>
                    <p>Sales distribution</p>
                  </div>
                </div>

                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={categories}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={65}
                      outerRadius={95}
                      paddingAngle={4}
                    >
                      {categories.map((item, index) => (
                        <Cell key={item.name} fill={colors[index]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </section>

            <section className="chart-grid">
              <div className="panel">
                <div className="panel-heading">
                  <div>
                    <h3>Top Product Performance</h3>
                    <p>Revenue by product</p>
                  </div>
                </div>

                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={products}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#293047" />
                    <XAxis dataKey="name" stroke="#929bb2" />
                    <YAxis stroke="#929bb2" />
                    <Tooltip />
                    <Bar dataKey="sales" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="panel">
                <div className="panel-heading">
                  <div>
                    <h3>Regional Sales</h3>
                    <p>Revenue by region</p>
                  </div>
                </div>

                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={regions} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#293047" />
                    <XAxis type="number" stroke="#929bb2" />
                    <YAxis
                      type="category"
                      dataKey="region"
                      width={100}
                      stroke="#929bb2"
                    />
                    <Tooltip />
                    <Bar dataKey="sales" fill="#06b6d4" radius={[0, 6, 6, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </section>
          </>
        )}

        {activeTab === "Products" && (
          <section className="panel">
            <h3>Product Performance</h3>
            <p>Compare revenue across product categories.</p>
            {products.map((product) => (
              <div className="product-row" key={product.name}>
                <span>{product.name}</span>
                <strong>{formatMoney(product.sales)}</strong>
              </div>
            ))}
          </section>
        )}

        {activeTab === "Regions" && (
          <section className="panel">
            <h3>Regional Performance</h3>
            <p>Compare revenue across global markets.</p>
            {regions.map((region) => (
              <div className="product-row" key={region.region}>
                <span>{region.region}</span>
                <strong>{formatMoney(region.sales)}</strong>
              </div>
            ))}
          </section>
        )}

        {activeTab === "Customers" && (
          <section className="panel">
            <h3>Customer Analytics</h3>
            <p>Customer analytics section – ready for customer transaction data.</p>
            <div className="customer-placeholder">
              <Users size={35} />
              <h2>Customer Intelligence</h2>
              <p>Next: customer segmentation, retention and purchasing behaviour.</p>
            </div>
          </section>
        )}

        <footer>
          <span>RetailPulse AI © 2025</span>
          <span>Illustrative demo data · Not live business data</span>
        </footer>
      </main>
    </div>
  );
}

