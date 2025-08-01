import React from 'react';
import { Link, Outlet } from 'react-router-dom';

function Layout() {
  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <Link className="navbar-brand" to="/">MySite</Link>
          <div>
            <ul className="navbar-nav ms-auto flex-row">
              <li className="nav-item me-3">
                <Link className="nav-link" to="/">Home</Link>
              </li>
              <li className="nav-item me-3">
                <Link className="nav-link" to="/about">About</Link>
              </li>
              <li className="nav-item me-3">
                <Link className="nav-link" to="/contact">Contact</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <main className="container mt-4">
        <Outlet />
      </main>
    </>
  );
}

export default Layout;
