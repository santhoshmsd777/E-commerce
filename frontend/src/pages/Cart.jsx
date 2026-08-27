import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'


function Cart() {

  const [cart, setCart] = useState([])


  useEffect(() => {

    const savedCart =
      JSON.parse(localStorage.getItem('cart')) || []

    setCart(savedCart)

  }, [])


  const updateCart = (updatedCart) => {

    setCart(updatedCart)

    localStorage.setItem(
      'cart',
      JSON.stringify(updatedCart)
    )

  }


  const increaseQuantity = (id) => {

    const updatedCart = cart.map(item => {

      if (item.id === id) {

        if (item.quantity < item.stock) {

          return {
            ...item,
            quantity: item.quantity + 1
          }

        }

      }

      return item

    })

    updateCart(updatedCart)

  }


  const decreaseQuantity = (id) => {

    const updatedCart = cart.map(item => {

      if (item.id === id) {

        if (item.quantity > 1) {

          return {
            ...item,
            quantity: item.quantity - 1
          }

        }

      }

      return item

    })

    updateCart(updatedCart)

  }


  const removeFromCart = (id) => {

    const updatedCart =
      cart.filter(item => item.id !== id)

    updateCart(updatedCart)

  }


  const total = cart.reduce(
    (sum, item) =>
      sum + Number(item.price) * item.quantity,
    0
  )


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


        <Link to="/products">
          Continue Shopping
        </Link>

      </nav>


      <div className="cart-page">

        <h1>
          Shopping Cart
        </h1>


        {cart.length === 0 ? (

          <div>

            <h2>
              Your cart is empty
            </h2>

            <Link to="/products">

              <button className="cart-button">
                Start Shopping
              </button>

            </Link>

          </div>

        ) : (

          <>

            {cart.map(item => (

              <div
                className="cart-item"
                key={item.id}
              >

                {item.image ? (

                  <img
                    src={item.image}
                    alt={item.name}
                  />

                ) : (

                  <div className="no-image">
                    No Image
                  </div>

                )}


                <div>

                  <h3>
                    {item.name}
                  </h3>


                  <p>
                    ₹{item.price}
                  </p>


                  <div>

                    <button
                      onClick={() =>
                        decreaseQuantity(item.id)
                      }
                    >
                      -
                    </button>


                    <span>
                      {' '}
                      {item.quantity}
                      {' '}
                    </span>


                    <button
                      onClick={() =>
                        increaseQuantity(item.id)
                      }
                    >
                      +
                    </button>

                  </div>


                  <p>
                    Subtotal: ₹
                    {Number(item.price) *
                      item.quantity}
                  </p>


                  <button
                    className="remove-button"
                    onClick={() =>
                      removeFromCart(item.id)
                    }
                  >
                    Remove
                  </button>

                </div>

              </div>

            ))}


            <div className="cart-total">

              <h2>
                Total: ₹{total}
              </h2>


              <Link to="/checkout">

                <button className="cart-button">
                  Checkout
                </button>

              </Link>

            </div>

          </>

        )}

      </div>

    </>

  )
}


export default Cart