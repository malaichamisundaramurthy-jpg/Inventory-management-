
import React from 'react'
import { NavLink } from 'react-router-dom'

import {
  LayoutDashboard,
  Package,
  PlusCircle,
  Truck,
  BarChart3,
  Activity
} from 'lucide-react'

const Sidebar = ({ isOpen, closeSidebar }) => {
  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Products', path: '/products', icon: Package },
    { name: 'Add Product', path: '/add-product', icon: PlusCircle },
    { name: 'Suppliers', path: '/suppliers', icon: Truck },
    { name: 'Reports', path: '/reports', icon: BarChart3 },
    { name: 'Workspace', path: '/workspace', icon: Activity }
  ]

  return (
    <>
      <aside className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>
        <h2>Inventory</h2>

        <ul>
          {menuItems.map((item) => {
            const Icon = item.icon

            return (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  onClick={closeSidebar}
                  className={({ isActive }) =>
                    isActive ? 'active-menu' : ''
                  }
                >
                  <Icon size={20} />
                  <span>{item.name}</span>
                </NavLink>
              </li>
            )
          })}
        </ul>
      </aside>

      {isOpen && (
        <div
          className="sidebar-overlay"
          onClick={closeSidebar}
        ></div>
      )}
    </>
  )
}

export default Sidebar
