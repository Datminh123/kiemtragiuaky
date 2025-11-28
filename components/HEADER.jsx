// src/components/HEADER.jsx
const HEADER = () => {
    return (
      <header className="header">
        <div className="logo">Anonime</div>
        <nav className="nav">
          <a href="#" className="nav-link">Home</a>
          <a href="#" className="nav-link">List anime</a>
        </nav>
        <div className="search">
          <input type="text" placeholder="Search anime or movie" className="search-input" />
        </div>
      </header>
    );
  };
  
  export default HEADER;