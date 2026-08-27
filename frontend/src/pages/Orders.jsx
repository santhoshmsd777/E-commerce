import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'


function Orders() {

  const [orders, setOrders] = useState([])


  useEffect(() => {

    fetch('http://127.0.0.1:8000/api/orders/')
      .then(response => response.json())
      .then(data => setOrders(data))

  }, [])


  return (

    <div className="cart-page">

      <h1>Orders</h1>


      {orders.map(order => (

        <div
          className="cart-item"
          key={order.id}
        >

          <div>

            <h3>
              Order #{order.id}
            </h3>

            <p>
              Name: {order.name}
            </p>

            <p>
              Total: ₹{order.total}
            </p>

            <p>
              Status: {order.status}
            </p>

            <p>
              {order.created_at}
            </p>

          </div>

        </div>

      ))}


      <Link to="/products">
        Continue Shopping
      </Link>

    </div>

  )
}


export default Orders