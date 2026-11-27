import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

const productSchema = z.object({
  productName: z.string().min(3, 'Product name must contain at least 3 characters'),
  productId: z.string().min(3, 'Product ID must contain at least 3 characters'),
  category: z.string().min(1, 'Please select a category'),
  quantity: z.coerce.number().int('Quantity must be a whole number').min(1, 'Quantity must be at least 1'),
  price: z.coerce.number().min(0.01, 'Price must be greater than 0'),
  supplier: z.string().min(2, 'Supplier name is required'),
  description: z.string().min(5, 'Description must contain at least 5 characters')
})

const AddProduct = () => {
  const [success, setSuccess] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(productSchema),
    defaultValues: {
      productName: '',
      productId: '',
      category: '',
      quantity: '',
      price: '',
      supplier: '',
      description: ''
    }
  })

  const onSubmit = (data) => {
    console.log('Product Details:', data)
    setSuccess(true)
    reset()
  }

  return (
    <div className="form-container">
      <h1>Add New Product</h1>
      <p>Enter product details to add to inventory.</p>

      {success && (
        <div className="success-message">
          Product added successfully!
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)}>

        <label>Product Name</label>
        <input {...register('productName')} placeholder="Enter product name" />
        <p className="error-message">{errors.productName?.message}</p>

        <label>Product ID</label>
        <input {...register('productId')} placeholder="Enter product ID" />
        <p className="error-message">{errors.productId?.message}</p>

        <label>Category</label>
        <select {...register('category')}>
          <option value="">Select Category</option>
          <option value="Electronics">Electronics</option>
          <option value="Accessories">Accessories</option>
          <option value="Furniture">Furniture</option>
          <option value="Clothing">Clothing</option>
        </select>
        <p className="error-message">{errors.category?.message}</p>

        <label>Quantity</label>
        <input type="number" {...register('quantity')} placeholder="Enter quantity" />
        <p className="error-message">{errors.quantity?.message}</p>

        <label>Price</label>
        <input type="number" step="0.01" {...register('price')} placeholder="Enter price" />
        <p className="error-message">{errors.price?.message}</p>

        <label>Supplier Name</label>
        <input {...register('supplier')} placeholder="Enter supplier name" />
        <p className="error-message">{errors.supplier?.message}</p>

        <label>Description</label>
        <textarea {...register('description')} placeholder="Enter product description" />
        <p className="error-message">{errors.description?.message}</p>

        <button type="submit">Add Product</button>

      </form>
    </div>
  )
}

export default AddProduct