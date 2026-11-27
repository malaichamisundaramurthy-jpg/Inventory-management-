import React from 'react'
import { Menu, Package } from 'lucide-react'

const Navbar = ({ toggleSidebar }) => {

  return (
    <nav className="top-navbar">

      <div className="navbar-left">

        <button
          className="menu-btn"
          onClick={toggleSidebar}
        >
          <Menu size={24} />
        </button>

        <h2>
          <Package size={25} />
          Inventory Management System
        </h2>

      </div>

      <div className="navbar-right">
        <span>Admin</span>
      </div>

    </nav>
  )
}

export default Navbar