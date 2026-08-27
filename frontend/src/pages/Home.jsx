import { Link } from 'react-router-dom'

function Home() {

  const categories = [
    ['Men', '👔'],
    ['Women', '👗'],
    ['Kids', '👟'],
    ['Home', '🏠']
  ]

  const features = [
    ['🚚', 'Fast Delivery', 'Quick delivery to your doorstep'],
    ['🔒', 'Secure Payment', 'Safe and secure payments'],
    ['↩️', 'Easy Returns', 'Simple return process'],
    ['⭐', 'Quality Products', 'Products you can trust']
  ]

  return (
    <>

      <nav className="navbar">

        <Link to="/" className="logo">
          MiniShop
        </Link>

        <div className="menu">

          {categories.map(item => (
            <Link
              key={item[0]}
              to={`/products?category=${item[0]}`}
            >
              {item[0]}
            </Link>
          ))}

        </div>

        <div className="nav-right">

          <Link to="/products" className="search-icon">
            🔍
          </Link>

          <Link to="/cart">
            🛒 Cart
          </Link>

        </div>

      </nav>


      <section className="hero">

        <div className="hero-content">

          <p>NEW COLLECTION</p>

          <h1>
            Fashion For<br />
            Everyone
          </h1>

          <p>
            Discover stylish products at amazing prices.
          </p>

          <Link to="/products">
            <button>SHOP NOW</button>
          </Link>

        </div>

      </section>


      <section className="section">

        <h2>Shop By Category</h2>

        <p className="subtitle">
          Find something you love
        </p>

        <div className="category-box">

          {categories.map(item => (

            <Link
              key={item[0]}
              to={`/products?category=${item[0]}`}
              className="category"
            >

              <div className="category-icon">
                {item[1]}
              </div>

              <h3>{item[0]}</h3>

              <p>Explore Collection</p>

            </Link>

          ))}

        </div>

      </section>


      <section className="offer">

        <div>

          <p>LIMITED TIME OFFER</p>

          <h2>Up to 50% OFF</h2>

          <p>
            Shop your favourite products today.
          </p>

        </div>

        <Link to="/products">
          <button>SHOP NOW</button>
        </Link>

      </section>


      <section className="features">

        {features.map(item => (

          <div key={item[1]}>

            <span>{item[0]}</span>

            <h3>{item[1]}</h3>

            <p>{item[2]}</p>

          </div>

        ))}

      </section>


      <section className="newsletter">

        <h2>Stay Updated</h2>

        <p>
          Get updates about new products and offers.
        </p>

        <div className="subscribe">

          <input
            type="email"
            placeholder="Enter your email"
          />

          <button>
            SUBSCRIBE
          </button>

        </div>

      </section>


      <footer>

        <div className="footer-content">

          <div>

            <h2>MiniShop</h2>

            <p>
              Simple shopping for everyone.
            </p>

          </div>


          <div>

            <h3>Quick Links</h3>

            <Link to="/">Home</Link>

            <Link to="/products">
              Products
            </Link>

            <Link to="/cart">
              Cart
            </Link>

          </div>


          <div>

            <h3>Categories</h3>

            {categories.map(item => (

              <Link
                key={item[0]}
                to={`/products?category=${item[0]}`}
              >
                {item[0]}
              </Link>

            ))}

          </div>


          <div>

            <h3>Contact</h3>

            <p>
              📧 minishop@gmail.com
            </p>

            <p>
              📞 +91 98765 43210
            </p>

          </div>

        </div>


        <div className="copyright">

          © 2026 MiniShop. All Rights Reserved.

        </div>

      </footer>

    </>
  )
}

export default Home