import React from 'react'

const Products = () => {
  const products = [
    { id: 'P001', name: 'Laptop', category: 'Electronics', quantity: 25, price: 45000 },
    { id: 'P002', name: 'Keyboard', category: 'Accessories', quantity: 8, price: 1200 },
    { id: 'P003', name: 'Mouse', category: 'Accessories', quantity: 50, price: 500 },
    { id: 'P004', name: 'Monitor', category: 'Electronics', quantity: 5, price: 12000 }
  ]

  return (
    <div className="page-container">
      <h1>Products</h1>
      <p>Manage your inventory products.</p>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Product ID</th>
              <th>Product Name</th>
              <th>Category</th>
              <th>Quantity</th>
              <th>Price</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td>{product.id}</td>
                <td>{product.name}</td>
                <td>{product.category}</td>
                <td>{product.quantity}</td>
                <td>₹{product.price}</td>
                <td>
                  <span className={
                    product.quantity <= 10
                      ? 'status-low'
                      : 'status-available'
                  }>
                    {product.quantity <= 10 ? 'Low Stock' : 'Available'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Products