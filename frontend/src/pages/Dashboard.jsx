import React from 'react'
import { Package, Boxes, Truck, AlertTriangle } from 'lucide-react'

const Dashboard = () => {
  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold mb-2">
        Dashboard
      </h1>

      <p className="text-gray-500 mb-6">
        Welcome to Inventory Management System
      </p>

      <div className="grid grid-cols-4 gap-5">

        <div className="bg-white p-5 rounded-xl shadow">
          <Package size={30} />
          <h3 className="mt-3 text-gray-500">Total Products</h3>
          <h2 className="text-2xl font-bold">1200</h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <Boxes size={30} />
          <h3 className="mt-3 text-gray-500">Total Stock</h3>
          <h2 className="text-2xl font-bold">3500</h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <Truck size={30} />
          <h3 className="mt-3 text-gray-500">Total Suppliers</h3>
          <h2 className="text-2xl font-bold">180</h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <AlertTriangle size={30} />
          <h3 className="mt-3 text-gray-500">Low Stock Items</h3>
          <h2 className="text-2xl font-bold">25</h2>
        </div>

      </div>

    </div>
  )
}

export default Dashboard