import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      {/* Header */}
      <header className="header">
        <div className="container">
          <nav className="nav">
            <div className="nav-logo">
              <Image src="/images/H & C.png" alt="Logo" width={100} height={50} />
            </div>
            <ul className="nav-menu" id="navMenu">
              <li><a href="#home" className="nav-link active">Home</a></li>
              <li><a href="#about" className="nav-link">About</a></li>
              <li><a href="#menu" className="nav-link">Menu</a></li>
              <li><a href="#services" className="nav-link">Services</a></li>
              <li><a href="#gallery" className="nav-link">Gallery</a></li>
              <li><a href="#reviews" className="nav-link">Reviews</a></li>
              <li><a href="#contact" className="nav-link">Contact</a></li>
            </ul>
            <button className="nav-toggle" id="navToggle" aria-label="Toggle navigation">
              <span></span>
              <span></span>
              <span></span>
            </button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="hero">
        <Image 
          src="/hero_crispy_food_1767796966834.png" 
          alt="Delicious crispy food" 
          fill
          className="hero-bg"
          priority
          style={{ objectFit: 'cover' }}
        />
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">Hot & Crispy Restaurant</h1>
          <p className="hero-tagline">Inside Juicy, Outside Crispy</p>
          <div className="hero-cta">
            <a href="tel:+919876543210" className="btn btn-primary btn-lg">Order Now</a>
            <a href="#contact" className="btn btn-outline btn-lg">Book a Table</a>
            <a href="https://www.google.com/maps/place/4W5W%2B46+Ghoramara,+Bihar" target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-lg">Get Directions</a>
          </div>
        </div>
      </section>

      {/* About Us */}
      <section id="about" className="section section-alt">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">About Us</h2>
            <p className="section-subtitle">Where Quality Meets Flavor</p>
          </div>
          <div className="grid grid-2" style={{ alignItems: 'center', gap: 'var(--space-6)' }}>
            <div>
              <Image 
                src="/images/about.png" 
                alt="Restaurant interior" 
                width={600}
                height={400}
                style={{ borderRadius: 'var(--radius-xl)', width: '100%', height: 'auto' }}
              />
            </div>
            <div>
              <h3 style={{ marginBottom: 'var(--space-3)' }}>Welcome to Hot & Crispy</h3>
              <p style={{ marginBottom: 'var(--space-3)' }}>
                At Hot & Crispy Restaurant, we bring you the perfect blend of quality food, warm hospitality, and a trendy atmosphere. Located in the heart of Ghoramara, Bihar, we&apos;ve become the go-to destination for families, students, and food lovers.
              </p>
              <p style={{ marginBottom: 'var(--space-3)' }}>
                Our menu features 100% halal offerings, from crispy fried specialties to authentic Indian cuisine. Whether you&apos;re craving a quick bite or a full dinner experience, we&apos;ve got you covered—open daily until 11:00 PM for those late-night cravings!
              </p>
              <div className="grid grid-2" style={{ gap: 'var(--space-2)', marginTop: 'var(--space-4)' }}>
                <div className="card">
                  <h4 style={{ fontSize: 'var(--font-size-xl)', marginBottom: 'var(--space-1)' }}>🍗 100% Halal</h4>
                  <p style={{ fontSize: 'var(--font-size-sm)', marginBottom: '0' }}>Quality certified halal food</p>
                </div>
                <div className="card">
                  <h4 style={{ fontSize: 'var(--font-size-xl)', marginBottom: 'var(--space-1)' }}>🌙 Late Night</h4>
                  <p style={{ fontSize: 'var(--font-size-sm)', marginBottom: '0' }}>Open until 11:00 PM daily</p>
                </div>
                <div className="card">
                  <h4 style={{ fontSize: 'var(--font-size-xl)', marginBottom: 'var(--space-1)' }}>👨‍👩‍👧‍👦 Family Friendly</h4>
                  <p style={{ fontSize: 'var(--font-size-sm)', marginBottom: '0' }}>Perfect for all occasions</p>
                </div>
                <div className="card">
                  <h4 style={{ fontSize: 'var(--font-size-xl)', marginBottom: 'var(--space-1)' }}>🎯 Upmarket Vibe</h4>
                  <p style={{ fontSize: 'var(--font-size-sm)', marginBottom: '0' }}>Casual yet trendy dining</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Our Menu</h2>
            <p className="section-subtitle">Fresh, Crispy & Delicious • All Meals include regular fries and 200ml soda</p>
          </div>
          
          <div className="grid grid-2" style={{ gap: 'var(--space-6)' }}>
            {/* Burgers & Meals */}
            <div className="card">
              <h3 style={{ color: 'var(--color-primary)', marginBottom: 'var(--space-3)' }}>� Burgers & Meals</h3>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                <li className="flex-between">
                  <span><strong>Mighty Zinger Burger Meal</strong><br/><small style={{ color: 'var(--color-gray)' }}>Was ₹299 | With Cheese: ₹189</small></span>
                  <span style={{ color: 'var(--color-primary)', fontWeight: 'var(--font-weight-bold)' }}>₹179</span>
                </li>
                <li className="flex-between">
                  <span><strong>Veg Burger</strong><br/><small style={{ color: 'var(--color-gray)' }}>Was ₹117 | Meal: ₹159</small></span>
                  <span style={{ color: 'var(--color-primary)', fontWeight: 'var(--font-weight-bold)' }}>₹70</span>
                </li>
                <li className="flex-between">
                  <span><strong>Zinger Burger</strong><br/><small style={{ color: 'var(--color-gray)' }}>Was ₹159 | With Cheese: ₹105</small></span>
                  <span style={{ color: 'var(--color-primary)', fontWeight: 'var(--font-weight-bold)' }}>₹95</span>
                </li>
                <li className="flex-between">
                  <span><strong>Zinger Burger Meal</strong><br/><small style={{ color: 'var(--color-gray)' }}>Was ₹229 | With Cheese: ₹147</small></span>
                  <span style={{ color: 'var(--color-primary)', fontWeight: 'var(--font-weight-bold)' }}>₹137</span>
                </li>
                <li className="flex-between">
                  <span><strong>Mighty Zinger Burger</strong><br/><small style={{ color: 'var(--color-gray)' }}>Was ₹229 | With Cheese: ₹147</small></span>
                  <span style={{ color: 'var(--color-primary)', fontWeight: 'var(--font-weight-bold)' }}>₹137</span>
                </li>
                <li className="flex-between" style={{ borderTop: '1px solid var(--color-gray-light)', paddingTop: 'var(--space-2)', marginTop: 'var(--space-2)' }}>
                  <span><strong>Family Meal Deal</strong><br/><small style={{ color: 'var(--color-gray)' }}>Zinger, 3pcs Wings, 3pcs Drum, Fries, Soda</small></span>
                  <span style={{ color: 'var(--color-primary)', fontWeight: 'var(--font-weight-bold)' }}>₹445</span>
                </li>
              </ul>
            </div>

            {/* Fried Chicken & Sides */}
            <div className="card">
              <h3 style={{ color: 'var(--color-secondary)', marginBottom: 'var(--space-3)' }}>🍗 Fried Chicken & Sides</h3>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                <li className="flex-between">
                  <span><strong>Chicken Popcorn</strong><br/><small style={{ color: 'var(--color-gray)' }}>Regular / Large</small></span>
                  <span style={{ color: 'var(--color-primary)', fontWeight: 'var(--font-weight-bold)' }}>₹80/₹140</span>
                </li>
                <li className="flex-between">
                  <span><strong>Chicken Broast</strong><br/><small style={{ color: 'var(--color-gray)' }}>1 Pc / 3 Pcs</small></span>
                  <span style={{ color: 'var(--color-primary)', fontWeight: 'var(--font-weight-bold)' }}>₹70/₹180</span>
                </li>
                <li className="flex-between">
                  <span><strong>Chicken Broast Meal</strong><br/><small style={{ color: 'var(--color-gray)' }}>1 Pc / 3 Pcs</small></span>
                  <span style={{ color: 'var(--color-primary)', fontWeight: 'var(--font-weight-bold)' }}>₹112/₹222</span>
                </li>
                <li className="flex-between">
                  <span><strong>Chicken Wings</strong><br/><small style={{ color: 'var(--color-gray)' }}>6 Pcs / 12 Pcs</small></span>
                  <span style={{ color: 'var(--color-primary)', fontWeight: 'var(--font-weight-bold)' }}>₹140/₹255</span>
                </li>
                <li className="flex-between">
                  <span><strong>Chicken Wings Meal</strong><br/><small style={{ color: 'var(--color-gray)' }}>6 Pcs / 12 Pcs</small></span>
                  <span style={{ color: 'var(--color-primary)', fontWeight: 'var(--font-weight-bold)' }}>₹182/₹297</span>
                </li>
                <li className="flex-between">
                  <span><strong>French Fries</strong><br/><small style={{ color: 'var(--color-gray)' }}>Small / Regular</small></span>
                  <span style={{ color: 'var(--color-primary)', fontWeight: 'var(--font-weight-bold)' }}>₹42/₹65</span>
                </li>
              </ul>
            </div>

            {/* Veg Pizza */}
            <div className="card">
              <h3 style={{ color: 'var(--color-primary)', marginBottom: 'var(--space-3)' }}>🍕 Veg Pizza</h3>
              <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-gray)', marginBottom: 'var(--space-2)' }}>Prices: Small (6") / Large (9") / Large Thin (9")</p>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                <li className="flex-between">
                  <span><strong>Margherita</strong></span>
                  <span style={{ color: 'var(--color-primary)', fontWeight: 'var(--font-weight-bold)' }}>₹133/₹221/₹211</span>
                </li>
                <li className="flex-between">
                  <span><strong>Onion / Tomato</strong></span>
                  <span style={{ color: 'var(--color-primary)', fontWeight: 'var(--font-weight-bold)' }}>₹139/₹236/₹226</span>
                </li>
                <li className="flex-between">
                  <span><strong>Mushroom / Sweet Corn / Paneer</strong></span>
                  <span style={{ color: 'var(--color-primary)', fontWeight: 'var(--font-weight-bold)' }}>₹157/₹261/₹251</span>
                </li>
                <li className="flex-between">
                  <span><strong>Veg Lover</strong></span>
                  <span style={{ color: 'var(--color-primary)', fontWeight: 'var(--font-weight-bold)' }}>₹167/₹281/₹271</span>
                </li>
                <li className="flex-between">
                  <span><strong>Veg Supreme</strong></span>
                  <span style={{ color: 'var(--color-primary)', fontWeight: 'var(--font-weight-bold)' }}>₹202/₹329/₹319</span>
                </li>
                <li className="flex-between">
                  <span><strong>Kids Special Pizza</strong><br/><small style={{ color: 'var(--color-gray)' }}>Was ₹148</small></span>
                  <span style={{ color: 'var(--color-primary)', fontWeight: 'var(--font-weight-bold)' }}>₹89</span>
                </li>
              </ul>
            </div>

            {/* Non-Veg Pizza */}
            <div className="card">
              <h3 style={{ color: 'var(--color-secondary)', marginBottom: 'var(--space-3)' }}>🍕 Non-Veg Pizza</h3>
              <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-gray)', marginBottom: 'var(--space-2)' }}>Prices: Small (6") / Large (9") / Large Thin (9")</p>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                <li className="flex-between">
                  <span><strong>Chicken Pizza</strong></span>
                  <span style={{ color: 'var(--color-primary)', fontWeight: 'var(--font-weight-bold)' }}>₹172/₹276/₹266</span>
                </li>
                <li className="flex-between">
                  <span><strong>BBQ Chicken / Chicken Onion</strong></span>
                  <span style={{ color: 'var(--color-primary)', fontWeight: 'var(--font-weight-bold)' }}>₹176/₹281/₹271</span>
                </li>
                <li className="flex-between">
                  <span><strong>Spicy Pizza</strong></span>
                  <span style={{ color: 'var(--color-primary)', fontWeight: 'var(--font-weight-bold)' }}>₹189/₹301/₹291</span>
                </li>
                <li className="flex-between">
                  <span><strong>Chicken Supreme</strong></span>
                  <span style={{ color: 'var(--color-primary)', fontWeight: 'var(--font-weight-bold)' }}>₹202/₹329/₹319</span>
                </li>
              </ul>
            </div>

            {/* Wraps & Specialty */}
            <div className="card">
              <h3 style={{ color: 'var(--color-primary)', marginBottom: 'var(--space-3)' }}>🌯 Wraps & Specialty</h3>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                <li className="flex-between">
                  <span><strong>Creamy Chicken Barrah</strong><br/><small style={{ color: 'var(--color-gray)' }}>2 Pcs / 4 Pcs</small></span>
                  <span style={{ color: 'var(--color-primary)', fontWeight: 'var(--font-weight-bold)' }}>₹130/₹240</span>
                </li>
                <li className="flex-between">
                  <span><strong>Creamy Chicken Booti</strong><br/><small style={{ color: 'var(--color-gray)' }}>Was ₹217</small></span>
                  <span style={{ color: 'var(--color-primary)', fontWeight: 'var(--font-weight-bold)' }}>₹130</span>
                </li>
                <li className="flex-between">
                  <span><strong>Crispy Chicken Wrap</strong><br/><small style={{ color: 'var(--color-gray)' }}>Was ₹209</small></span>
                  <span style={{ color: 'var(--color-primary)', fontWeight: 'var(--font-weight-bold)' }}>₹125</span>
                </li>
                <li className="flex-between">
                  <span><strong>Crispy Chicken Wrap Meal</strong><br/><small style={{ color: 'var(--color-gray)' }}>Was ₹279</small></span>
                  <span style={{ color: 'var(--color-primary)', fontWeight: 'var(--font-weight-bold)' }}>₹167</span>
                </li>
                <li className="flex-between">
                  <span><strong>Double Down</strong><br/><small style={{ color: 'var(--color-gray)' }}>Was ₹250</small></span>
                  <span style={{ color: 'var(--color-primary)', fontWeight: 'var(--font-weight-bold)' }}>₹150</span>
                </li>
                <li className="flex-between">
                  <span><strong>Chizza</strong><br/><small style={{ color: 'var(--color-gray)' }}>Was ₹400</small></span>
                  <span style={{ color: 'var(--color-primary)', fontWeight: 'var(--font-weight-bold)' }}>₹240</span>
                </li>
              </ul>
            </div>

            {/* Kids Menu */}
            <div className="card">
              <h3 style={{ color: 'var(--color-secondary)', marginBottom: 'var(--space-3)' }}>👶 Kids Special</h3>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                <li className="flex-between">
                  <span><strong>Kids Special Pizza</strong><br/><small style={{ color: 'var(--color-gray)' }}>Perfect size for little ones</small></span>
                  <span style={{ color: 'var(--color-primary)', fontWeight: 'var(--font-weight-bold)' }}>₹89</span>
                </li>
                <li className="flex-between">
                  <span><strong>Kids Chicken Meal</strong><br/><small style={{ color: 'var(--color-gray)' }}>With fries and drink</small></span>
                  <span style={{ color: 'var(--color-primary)', fontWeight: 'var(--font-weight-bold)' }}>₹150</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Services & Options */}
      <section id="services" className="section section-alt">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Services & Options</h2>
            <p className="section-subtitle">Multiple ways to enjoy our food</p>
          </div>
          <div className="grid grid-4">
            <div className="card card-feature">
              <div className="card-feature-icon">🍽️</div>
              <h4>Dine-In</h4>
              <p style={{ marginBottom: '0' }}>Enjoy our welcoming atmosphere with table service</p>
            </div>
            <div className="card card-feature">
              <div className="card-feature-icon">🥡</div>
              <h4>Takeaway</h4>
              <p style={{ marginBottom: '0' }}>Quick pickup for your favorite dishes</p>
            </div>
            <div className="card card-feature">
              <div className="card-feature-icon">🛵</div>
              <h4>Delivery</h4>
              <p style={{ marginBottom: '0' }}>Hot food delivered to your doorstep through Zomato</p>
            </div>
            <div className="card card-feature">
              <div className="card-feature-icon">📦</div>
              <h4>No-Contact</h4>
              <p style={{ marginBottom: '0' }}>Safe delivery & kerbside pickup available</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Why Choose Us</h2>
            <p className="section-subtitle">What makes us special</p>
          </div>
          <div className="grid grid-3">
            <div className="card card-feature">
              <div className="card-feature-icon">👨‍👩‍👧‍👦</div>
              <h4>Family-Friendly</h4>
              <p style={{ marginBottom: '0' }}>Perfect for family gatherings and special occasions. We welcome everyone with open arms!</p>
            </div>
            <div className="card card-feature">
              <div className="card-feature-icon">🎂</div>
              <h4>Kids&apos; Birthdays</h4>
              <p style={{ marginBottom: '0' }}>Special packages for kids&apos; birthday celebrations with dedicated kids menu</p>
            </div>
            <div className="card card-feature">
              <div className="card-feature-icon">🌙</div>
              <h4>Late-Night Dining</h4>
              <p style={{ marginBottom: '0' }}>Open until 11:00 PM daily for your late-night cravings</p>
            </div>
            <div className="card card-feature">
              <div className="card-feature-icon">🎓</div>
              <h4>Student Favorite</h4>
              <p style={{ marginBottom: '0' }}>Popular spot for university students and groups</p>
            </div>
            <div className="card card-feature">
              <div className="card-feature-icon">🍖</div>
              <h4>100% Halal</h4>
              <p style={{ marginBottom: '0' }}>All our meat is certified halal for your peace of mind</p>
            </div>
            <div className="card card-feature">
              <div className="card-feature-icon">👤</div>
              <h4>Solo Dining</h4>
              <p style={{ marginBottom: '0' }}>Comfortable seating for solo diners too</p>
            </div>
          </div>
        </div>
      </section>

      {/* Accessibility & Amenities */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Accessibility & Amenities</h2>
            <p className="section-subtitle">We&apos;ve thought of everything</p>
          </div>
          <div className="grid grid-3">
            <div className="card">
              <h4 style={{ marginBottom: 'var(--space-2)' }}>♿ Accessibility</h4>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-1)' }}>
                <li>✅ Wheelchair-accessible entrance</li>
                <li>✅ Wheelchair-accessible car park</li>
                <li>✅ Accessible restrooms</li>
              </ul>
            </div>
            <div className="card">
              <h4 style={{ marginBottom: 'var(--space-2)' }}>🅿️ Parking</h4>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-1)' }}>
                <li>✅ Free parking lot</li>
                <li>✅ Free street parking</li>
                <li>✅ Ample space available</li>
              </ul>
            </div>
            <div className="card">
              <h4 style={{ marginBottom: 'var(--space-2)' }}>💳 Payment Options</h4>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-1)' }}>
                <li>✅ Credit cards</li>
                <li>✅ Debit cards</li>
                <li>✅ NFC mobile payments</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Gallery</h2>
            <p className="section-subtitle">A peek into our food and ambiance</p>
          </div>
        </div>
        <div className="gallery">
          <div className="gallery-track">
            {/* First set of images */}
            <div className="gallery-item">
              <Image src="/images/gallery/1.png" alt="Delicious food presentation" width={400} height={300} style={{ objectFit: 'cover' }} />
              <div className="gallery-item-overlay">🍗</div>
            </div>
            <div className="gallery-item">
              <Image src="/images/gallery/2.png" alt="Restaurant specialty dish" width={400} height={300} style={{ objectFit: 'cover' }} />
              <div className="gallery-item-overlay">🍖</div>
            </div>
            <div className="gallery-item">
              <Image src="/images/gallery/3.png" alt="Crispy fried favorites" width={400} height={300} style={{ objectFit: 'cover' }} />
              <div className="gallery-item-overlay">🍛</div>
            </div>
            <div className="gallery-item">
              <Image src="/images/gallery/4.png" alt="Restaurant ambiance" width={400} height={300} style={{ objectFit: 'cover' }} />
              <div className="gallery-item-overlay">🏠</div>
            </div>
            <div className="gallery-item">
              <Image src="/images/gallery/5.png" alt="Hot and crispy menu items" width={400} height={300} style={{ objectFit: 'cover' }} />
              <div className="gallery-item-overlay">👨‍👩‍👧‍👦</div>
            </div>
            <div className="gallery-item">
              <Image src="/images/gallery/6.png" alt="Fresh ingredients" width={400} height={300} style={{ objectFit: 'cover' }} />
              <div className="gallery-item-overlay">👶</div>
            </div>
            <div className="gallery-item">
              <Image src="/images/gallery/7.png" alt="Signature dishes" width={400} height={300} style={{ objectFit: 'cover' }} />
              <div className="gallery-item-overlay">🌙</div>
            </div>
            <div className="gallery-item">
              <Image src="/images/gallery/8.png" alt="Grilled specialties" width={400} height={300} style={{ objectFit: 'cover' }} />
              <div className="gallery-item-overlay">🔥</div>
            </div>
            <div className="gallery-item">
              <Image src="/images/gallery/9.png" alt="Food platter" width={400} height={300} style={{ objectFit: 'cover' }} />
              <div className="gallery-item-overlay">�</div>
            </div>
            <div className="gallery-item">
              <Image src="/images/gallery/10.png" alt="Restaurant interior view" width={400} height={300} style={{ objectFit: 'cover' }} />
              <div className="gallery-item-overlay">✨</div>
            </div>
            <div className="gallery-item">
              <Image src="/images/gallery/11.png" alt="Tasty meal combo" width={400} height={300} style={{ objectFit: 'cover' }} />
              <div className="gallery-item-overlay">🍔</div>
            </div>
            <div className="gallery-item">
              <Image src="/images/gallery/12.png" alt="Dining experience" width={400} height={300} style={{ objectFit: 'cover' }} />
              <div className="gallery-item-overlay">🎯</div>
            </div>
            <div className="gallery-item">
              <Image src="/images/gallery/13.png" alt="Featured menu items" width={400} height={300} style={{ objectFit: 'cover' }} />
              <div className="gallery-item-overlay">⭐</div>
            </div>
            
            {/* Duplicate set for seamless loop */}
            <div className="gallery-item">
              <Image src="/images/gallery/1.png" alt="Delicious food presentation" width={400} height={300} style={{ objectFit: 'cover' }} />
              <div className="gallery-item-overlay">🍗</div>
            </div>
            <div className="gallery-item">
              <Image src="/images/gallery/2.png" alt="Restaurant specialty dish" width={400} height={300} style={{ objectFit: 'cover' }} />
              <div className="gallery-item-overlay">�</div>
            </div>
            <div className="gallery-item">
              <Image src="/images/gallery/3.png" alt="Crispy fried favorites" width={400} height={300} style={{ objectFit: 'cover' }} />
              <div className="gallery-item-overlay">🍛</div>
            </div>
            <div className="gallery-item">
              <Image src="/images/gallery/4.png" alt="Restaurant ambiance" width={400} height={300} style={{ objectFit: 'cover' }} />
              <div className="gallery-item-overlay">🏠</div>
            </div>
            <div className="gallery-item">
              <Image src="/images/gallery/5.png" alt="Hot and crispy menu items" width={400} height={300} style={{ objectFit: 'cover' }} />
              <div className="gallery-item-overlay">👨‍👩‍👧‍👦</div>
            </div>
            <div className="gallery-item">
              <Image src="/images/gallery/6.png" alt="Fresh ingredients" width={400} height={300} style={{ objectFit: 'cover' }} />
              <div className="gallery-item-overlay">👶</div>
            </div>
            <div className="gallery-item">
              <Image src="/images/gallery/7.png" alt="Signature dishes" width={400} height={300} style={{ objectFit: 'cover' }} />
              <div className="gallery-item-overlay">🌙</div>
            </div>
            <div className="gallery-item">
              <Image src="/images/gallery/8.png" alt="Grilled specialties" width={400} height={300} style={{ objectFit: 'cover' }} />
              <div className="gallery-item-overlay">🔥</div>
            </div>
            <div className="gallery-item">
              <Image src="/images/gallery/9.png" alt="Food platter" width={400} height={300} style={{ objectFit: 'cover' }} />
              <div className="gallery-item-overlay">🍕</div>
            </div>
            <div className="gallery-item">
              <Image src="/images/gallery/10.png" alt="Restaurant interior view" width={400} height={300} style={{ objectFit: 'cover' }} />
              <div className="gallery-item-overlay">✨</div>
            </div>
            <div className="gallery-item">
              <Image src="/images/gallery/11.png" alt="Tasty meal combo" width={400} height={300} style={{ objectFit: 'cover' }} />
              <div className="gallery-item-overlay">�</div>
            </div>
            <div className="gallery-item">
              <Image src="/images/gallery/12.png" alt="Dining experience" width={400} height={300} style={{ objectFit: 'cover' }} />
              <div className="gallery-item-overlay">🎯</div>
            </div>
            <div className="gallery-item">
              <Image src="/images/gallery/13.png" alt="Featured menu items" width={400} height={300} style={{ objectFit: 'cover' }} />
              <div className="gallery-item-overlay">⭐</div>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section id="reviews" className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">What Our Customers Say</h2>
            <p className="section-subtitle">Rated 4.8 ⭐ out of 5 based on 178 Google Reviews</p>
          </div>

          <div className="grid grid-3" style={{ gap: 'var(--space-4)' }}>
            {/* Review 1 */}
            <div className="card" style={{ padding: 'var(--space-4)' }}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: 'var(--space-2)' }}>
                <div style={{ flex: 1 }}>
                  <h4 style={{ marginBottom: 'var(--space-1)', fontSize: 'var(--font-size-lg)' }}>Nijamuddin Molla</h4>
                  <div style={{ color: '#FFB800', fontSize: 'var(--font-size-lg)', marginBottom: 'var(--space-1)' }}>⭐⭐⭐⭐⭐</div>
                  <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-gray)', marginBottom: '0' }}>~1 year ago</p>
                </div>
              </div>
              <p style={{ marginBottom: '0', lineHeight: '1.6' }}>
                &quot;Best restaurant of Kishanganj, I tried 4 Pieces creamy chicken barrah and Pizza, Chicken was very tender and creamy, This Pizza&apos;s taste better than Pizza Hut or MacDonald pizza&quot;
              </p>
            </div>

            {/* Review 2 */}
            <div className="card" style={{ padding: 'var(--space-4)' }}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: 'var(--space-2)' }}>
                <div style={{ flex: 1 }}>
                  <h4 style={{ marginBottom: 'var(--space-1)', fontSize: 'var(--font-size-lg)' }}>Taha Hussain</h4>
                  <div style={{ color: '#FFB800', fontSize: 'var(--font-size-lg)', marginBottom: 'var(--space-1)' }}>⭐⭐⭐⭐⭐</div>
                  <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-gray)', marginBottom: '0' }}>6 months ago</p>
                </div>
              </div>
              <p style={{ marginBottom: '0', lineHeight: '1.6' }}>
                &quot;Food was good and atmosphere is very well define&quot;
              </p>
            </div>

            {/* Review 3 */}
            <div className="card" style={{ padding: 'var(--space-4)' }}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: 'var(--space-2)' }}>
                <div style={{ flex: 1 }}>
                  <h4 style={{ marginBottom: 'var(--space-1)', fontSize: 'var(--font-size-lg)' }}>Mayal Alam</h4>
                  <div style={{ color: '#FFB800', fontSize: 'var(--font-size-lg)', marginBottom: 'var(--space-1)' }}>⭐⭐⭐⭐⭐</div>
                  <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-gray)', marginBottom: '0' }}>1 year ago</p>
                </div>
              </div>
              <p style={{ marginBottom: '0', lineHeight: '1.6' }}>
                &quot;Sooooo yummyyyy.. Must visit restaurant for foodieeeee&quot;
              </p>
            </div>

            {/* Review 4 */}
            <div className="card" style={{ padding: 'var(--space-4)' }}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: 'var(--space-2)' }}>
                <div style={{ flex: 1 }}>
                  <h4 style={{ marginBottom: 'var(--space-1)', fontSize: 'var(--font-size-lg)' }}>Watch guy</h4>
                  <div style={{ color: '#FFB800', fontSize: 'var(--font-size-lg)', marginBottom: 'var(--space-1)' }}>⭐⭐⭐⭐⭐</div>
                  <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-gray)', marginBottom: '0' }}>7 months ago</p>
                </div>
              </div>
              <p style={{ marginBottom: '0', lineHeight: '1.6' }}>
                &quot;Nice and polite staffs. Tasty food👍&quot;
              </p>
            </div>

            {/* Review 5 */}
            <div className="card" style={{ padding: 'var(--space-4)' }}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: 'var(--space-2)' }}>
                <div style={{ flex: 1 }}>
                  <h4 style={{ marginBottom: 'var(--space-1)', fontSize: 'var(--font-size-lg)' }}>Shaukat Alam</h4>
                  <div style={{ color: '#FFB800', fontSize: 'var(--font-size-lg)', marginBottom: 'var(--space-1)' }}>⭐⭐⭐⭐⭐</div>
                  <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-gray)', marginBottom: '0' }}>3 months ago</p>
                </div>
              </div>
              <p style={{ marginBottom: '0', lineHeight: '1.6' }}>
                &quot;Everything is good and the taste of food is amazing.&quot;
              </p>
            </div>

            {/* Review 6 */}
            <div className="card" style={{ padding: 'var(--space-4)' }}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: 'var(--space-2)' }}>
                <div style={{ flex: 1 }}>
                  <h4 style={{ marginBottom: 'var(--space-1)', fontSize: 'var(--font-size-lg)' }}>Afroz Alam</h4>
                  <div style={{ color: '#FFB800', fontSize: 'var(--font-size-lg)', marginBottom: 'var(--space-1)' }}>⭐⭐⭐⭐⭐</div>
                  <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-gray)', marginBottom: '0' }}>5 months ago</p>
                </div>
              </div>
              <p style={{ marginBottom: '0', lineHeight: '1.6' }}>
                &quot;One of the best place for family and food is really delicious.&quot;
              </p>
            </div>

            {/* Review 7 */}
            <div className="card" style={{ padding: 'var(--space-4)' }}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: 'var(--space-2)' }}>
                <div style={{ flex: 1 }}>
                  <h4 style={{ marginBottom: 'var(--space-1)', fontSize: 'var(--font-size-lg)' }}>Ejaz Alam</h4>
                  <div style={{ color: '#FFB800', fontSize: 'var(--font-size-lg)', marginBottom: 'var(--space-1)' }}>⭐⭐⭐⭐⭐</div>
                  <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-gray)', marginBottom: '0' }}>4 months ago</p>
                </div>
              </div>
              <p style={{ marginBottom: '0', lineHeight: '1.6' }}>
                &quot;The food was amazing, and the service was top-notch. Highly recommended for pizza lovers.&quot;
              </p>
            </div>

            {/* Review 8 */}
            <div className="card" style={{ padding: 'var(--space-4)' }}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: 'var(--space-2)' }}>
                <div style={{ flex: 1 }}>
                  <h4 style={{ marginBottom: 'var(--space-1)', fontSize: 'var(--font-size-lg)' }}>Zahida Parveen</h4>
                  <div style={{ color: '#FFB800', fontSize: 'var(--font-size-lg)', marginBottom: 'var(--space-1)' }}>⭐⭐⭐⭐⭐</div>
                  <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-gray)', marginBottom: '0' }}>1 month ago</p>
                </div>
              </div>
              <p style={{ marginBottom: '0', lineHeight: '1.6' }}>
                &quot;Very nice restaurant with a great atmosphere for family dinners.&quot;
              </p>
            </div>

            {/* Review 9 */}
            <div className="card" style={{ padding: 'var(--space-4)' }}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: 'var(--space-2)' }}>
                <div style={{ flex: 1 }}>
                  <h4 style={{ marginBottom: 'var(--space-1)', fontSize: 'var(--font-size-lg)' }}>AMZ EYE</h4>
                  <div style={{ color: '#FFB800', fontSize: 'var(--font-size-lg)', marginBottom: 'var(--space-1)' }}>⭐⭐⭐⭐⭐</div>
                  <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-gray)', marginBottom: '0' }}>3 weeks ago</p>
                </div>
              </div>
              <p style={{ marginBottom: '0', lineHeight: '1.6' }}>
                &quot;Good food, good life. A must visit in the area.&quot;
              </p>
            </div>
          </div>

          {/* Google Reviews Link */}
          <div style={{ textAlign: 'center', marginTop: 'var(--space-6)' }}>
            <a 
              href="https://maps.app.goo.gl/REJmjDXfvyf4wDXR9" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-primary btn-lg"
            >
              📝 Read All 178 Reviews on Google
            </a>
          </div>
        </div>
      </section>

      {/* Location & Contact */}
      <section id="contact" className="section section-alt">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Visit Us</h2>
            <p className="section-subtitle">We&apos;d love to serve you</p>
          </div>
          <div className="grid grid-2" style={{ gap: 'var(--space-6)', alignItems: 'start' }}>
            {/* Contact Info */}
            <div>
              <div className="card" style={{ marginBottom: 'var(--space-4)' }}>
                <h4 style={{ marginBottom: 'var(--space-3)' }}>📍 Address</h4>
                <p style={{ marginBottom: 'var(--space-2)' }}>
                  Dress Code, College Rd<br />
                  Ghoramara, Bihar 855107<br />
                  India
                </p>
                <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-gray)', marginBottom: '0' }}>
                  Location Code: 4W5W+46 Ghoramara, Bihar
                </p>
              </div>

              <div className="card" style={{ marginBottom: 'var(--space-4)' }}>
                <h4 style={{ marginBottom: 'var(--space-3)' }}>🕐 Opening Hours</h4>
                <p style={{ marginBottom: '0' }}>
                  <strong>Monday - Sunday</strong><br />
                  Open daily • Closes at 11:00 PM
                </p>
              </div>

              <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
                <a href="tel:+919876543210" className="btn btn-primary">📞 Call Us</a>
                <a href="https://www.google.com/maps/place/4W5W%2B46+Ghoramara,+Bihar" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">🗺️ Directions</a>
              </div>
            </div>

            {/* Map */}
            <div className="card" style={{ padding: '0', overflow: 'hidden', height: '400px' }}>
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d895.6792408066711!2d87.94390986955652!3d26.10815640283632!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39e516ba95732ca3%3A0xd175ae31660c2af0!2sAPNA%20DRUG%20AGENCY!5e0!3m2!1sen!2sin!4v1767799754674!5m2!1sen!2sin"
                width="100%" 
                height="400" 
                style={{ border: 0 }} 
                allowFullScreen={true}
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Hot & Crispy Restaurant Location"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h4>Hot & Crispy</h4>
              <p style={{ color: 'var(--color-gray)', marginBottom: 'var(--space-3)' }}>
                Crispy Bites, Unforgettable Nights<br />
                Open daily until 11:00 PM
              </p>
              <div className="social-links">
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Facebook">
                  <span style={{ fontSize: '20px' }}>f</span>
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Instagram">
                  <span style={{ fontSize: '20px' }}>📷</span>
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Twitter">
                  <span style={{ fontSize: '20px' }}>🐦</span>
                </a>
              </div>
            </div>

            <div className="footer-section">
              <h4>Quick Links</h4>
              <div className="footer-links">
                <a href="#home" className="footer-link">Home</a>
                <a href="#about" className="footer-link">About Us</a>
                <a href="#menu" className="footer-link">Menu</a>
                <a href="#services" className="footer-link">Services</a>
              </div>
            </div>

            <div className="footer-section">
              <h4>Contact</h4>
              <div className="footer-links">
                <a href="tel:+919876543210" className="footer-link">📞 Call: +91 98765 43210</a>
                <a href="mailto:info@hotandcrispy.com" className="footer-link">✉️ Email Us</a>
                <a href="https://www.google.com/maps/place/4W5W%2B46+Ghoramara,+Bihar" target="_blank" rel="noopener noreferrer" className="footer-link">📍 Get Directions</a>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <p style={{ marginBottom: '0' }}>&copy; 2026 Hot & Crispy Restaurant. All rights reserved. | Made with ❤️ in Bihar</p>
          </div>
        </div>
      </footer>
    </>
  );
}
