import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Checkout() {

  const navigate = useNavigate()

  const cart = JSON.parse(localStorage.getItem('cart')) || []

  const total = cart.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0
  )

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: ''
  })

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const placeOrder = async (e) => {

    e.preventDefault()

    if (cart.length === 0) {
      alert('Your cart is empty')
      return
    }

    try {

      const response = await fetch(
        'http://127.0.0.1:8000/api/orders/',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            name: form.name,
            email: form.email,
            phone: form.phone,
            address: form.address,
            total: total
          })
        }
      )

      if (response.ok) {

        alert('Order placed successfully!')

        localStorage.removeItem('cart')

        navigate('/orders')

      } else {

        alert('Failed to place order')

      }

    } catch (error) {

      alert('Cannot connect to Django server')

    }
  }


  return (
    <>

      <nav className="navbar">

        <Link to="/" className="logo">
          MiniShop
        </Link>

        <div className="menu">

          <Link to="/products?category=Men">
            Men
          </Link>

          <Link to="/products?category=Women">
            Women
          </Link>

          <Link to="/products?category=Kids">
            Kids
          </Link>

          <Link to="/products?category=Home">
            Home
          </Link>

        </div>

        <Link to="/cart">
          🛒 Cart
        </Link>

      </nav>


      <div className="checkout-page">

        <div className="checkout-box">

          <h1>Checkout</h1>

          <p className="checkout-text">
            Enter your details to place your order
          </p>


          <form onSubmit={placeOrder}>

            <label>Name</label>

            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={form.name}
              onChange={handleChange}
              required
            />


            <label>Email</label>

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              required
            />


            <label>Phone</label>

            <input
              type="text"
              name="phone"
              placeholder="Enter your phone number"
              value={form.phone}
              onChange={handleChange}
              required
            />


            <label>Address</label>

            <textarea
              name="address"
              placeholder="Enter your address"
              value={form.address}
              onChange={handleChange}
              required
            />


            <div className="checkout-total">

              <span>Total</span>

              <strong>
                ₹{total}
              </strong>

            </div>


            <button
              type="submit"
              className="place-order-button"
            >
              Place Order
            </button>

          </form>


          <Link
            to="/cart"
            className="back-cart"
          >
            ← Back to Cart
          </Link>

        </div>

      </div>

    </>
  )
}

export default Checkout