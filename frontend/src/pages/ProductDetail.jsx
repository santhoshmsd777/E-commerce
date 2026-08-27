import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'


function ProductDetail() {

  const { id } = useParams()

  const [product, setProduct] = useState(null)


  useEffect(() => {

    fetch(`http://127.0.0.1:8000/api/products/${id}/`)
      .then(response => response.json())
      .then(data => setProduct(data))

  }, [id])


  const addToCart = () => {

    const cart =
      JSON.parse(localStorage.getItem('cart')) || []


    const existingProduct =
      cart.find(item => item.id === product.id)


    if (existingProduct) {

      if (existingProduct.quantity >= product.stock) {

        alert('No more stock available')

        return

      }

      existingProduct.quantity += 1

    } else {

      cart.push({
        ...product,
        quantity: 1
      })

    }


    localStorage.setItem(
      'cart',
      JSON.stringify(cart)
    )


    alert('Product added to cart!')

  }


  if (!product) {

    return <h2>Loading...</h2>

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


      <div className="product-detail">


        <div className="product-image">

          {product.image ? (

            <img
              src={product.image}
              alt={product.name}
            />

          ) : (

            <div className="no-image">
              No Image
            </div>

          )}

        </div>


        <div className="product-info">

          <p className="product-category">
            {product.category}
          </p>


          <h1>
            {product.name}
          </h1>


          <h2>
            ₹{product.price}
          </h2>


          <p>
            {product.description}
          </p>


          <p>
            <strong>
              Stock:
            </strong>{' '}
            {product.stock}
          </p>


          {product.stock > 0 ? (

            <button
              className="cart-button"
              onClick={addToCart}
            >
              Add to Cart
            </button>

          ) : (

            <button
              className="cart-button"
              disabled
            >
              Out of Stock
            </button>

          )}


          <br />


          <Link to="/products">

            <button className="back-button">
              Back to Products
            </button>

          </Link>


        </div>

      </div>

    </>

  )
}


export default ProductDetail