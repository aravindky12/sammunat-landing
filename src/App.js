import "./App.css";

function App() {
  return (
    <div className="app">
      <header className="header">
        <h2 className="brand">Sammunat</h2>
      </header>

      <main className="main">
        <h1>Building Digital Solutions for Modern Businesses</h1>
        <p className="subtitle">
          Sammunat helps startups and organizations grow through technology,
          strategy, and reliable execution.
        </p>

        <div className="actions">
          <button className="btn primary">Get Started</button>
          <button className="btn outline">Contact Us</button>
        </div>

      </main>

      <section className="info">
        <div>
          <h3>Strategy</h3>
          <p>Clear planning aligned with business goals.</p>
        </div>
        <div>
          <h3>Technology</h3>
          <p>Scalable and maintainable modern solutions.</p>
        </div>
        <div>
          <h3>Execution</h3>
          <p>Focused delivery with attention to quality.</p>
        </div>
      </section>

      <footer className="footer">
        © 2025 Sammunat. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
