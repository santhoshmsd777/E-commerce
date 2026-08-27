import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'

function Products() {

  const [products, setProducts] = useState([])

  const [search, setSearch] = useState('')

  const [showSearch, setShowSearch] = useState(false)

  const [searchParams] = useSearchParams()

  const category = searchParams.get('category')


  useEffect(() => {

    fetch('http://127.0.0.1:8000/api/products/')
      .then(response => response.json())
      .then(data => {

        setProducts(data)

      })

  }, [])


  const filteredProducts = products.filter(product => {

    const categoryMatch =
      !category ||
      product.category === category

    const searchMatch =
      product.name
        .toLowerCase()
        .includes(search.toLowerCase())

    return categoryMatch && searchMatch

  })


  return (
    <>

      {/* Navbar */}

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


        {/* Search */}

        <div className="search-area">

          {showSearch && (

            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

          )}


          <button
            className="search-button"
            onClick={() => setShowSearch(!showSearch)}
          >
            🔍
          </button>

        </div>


        <Link to="/cart">
          🛒 Cart
        </Link>

      </nav>


      {/* Products */}

      <div className="products-page">

        <h1>
          {category ? category : 'All Products'}
        </h1>


        <div className="product-grid">

          {filteredProducts.map(product => (

            <div
              className="product-card"
              key={product.id}
            >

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


              <h3>
                {product.name}
              </h3>


              <p>
                {product.description}
              </p>


              <h3>
                ₹{product.price}
              </h3>


              <Link to={`/product/${product.id}`}>

                <button>
                  View Product
                </button>

              </Link>

            </div>

          ))}


          {filteredProducts.length === 0 && (

            <p>
              No products found.
            </p>

          )}

        </div>

      </div>

    </>
  )
}

export default Products