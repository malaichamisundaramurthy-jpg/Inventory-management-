
import React, { useEffect, useState } from 'react'
import api from '../lib/axios'

const Dashboard = () => {
  const [backendStatus, setBackendStatus] = useState(
    'Checking backend connection...'
  )

  useEffect(() => {
    api.get('/api/health')
      .then((response) => {
        setBackendStatus(response.data.message)
      })
      .catch((error) => {
        console.error('Backend Error:', error)
        setBackendStatus('Backend connection failed!')
      })
  }, [])

  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold mb-2">
        Dashboard
      </h1>

      <p className="text-gray-500 mb-2">
        Welcome to Inventory Management System
      </p>

      <p className="text-sm text-green-600 mb-6">
        {backendStatus}
      </p>

      <div className="grid grid-cols-4 gap-5">

        <div className="bg-white p-5 rounded-xl shadow">
          <h3 className="text-gray-500">Total Products</h3>
          <h2 className="text-2xl font-bold">1200</h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <h3 className="text-gray-500">Total Stock</h3>
          <h2 className="text-2xl font-bold">3500</h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <h3 className="text-gray-500">Total Suppliers</h3>
          <h2 className="text-2xl font-bold">180</h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <h3 className="text-gray-500">Low Stock Items</h3>
          <h2 className="text-2xl font-bold">25</h2>
        </div>

      </div>

    </div>
  )
}

export default Dashboard