import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const ProductDetail = () => {
    const { id } = useParams();
    const { addToCart, toggleWishlist, wishlist } = useStore();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeAccordion, setActiveAccordion] = useState(null);

    // Mock global products list
    const allProducts = [
        { id: 1, name: "Sapphire Halo Ring", price: "$1,250.00", image: `${import.meta.env.BASE_URL}images/058A0402.jpg`, category: "Rings", metal: "White Gold", gemstone: "Sapphire" },
        { id: 2, name: "Pearl Drop Necklace", price: "$890.00", image: `${import.meta.env.BASE_URL}images/058A0411-Edit.jpg`, category: "Necklaces", metal: "Yellow Gold", gemstone: "Pearl" },
        { id: 3, name: "Gold Link Bracelet", price: "$2,100.00", image: `${import.meta.env.BASE_URL}images/058A0661-Edit.jpg`, category: "Bracelets", metal: "Yellow Gold", gemstone: "None" },
        { id: 4, name: "Emerald Drop Earrings", price: "$3,400.00", image: `${import.meta.env.BASE_URL}images/058A0417-Edit.jpg`, category: "Earrings", metal: "Platinum", gemstone: "Emerald" },
        { id: 5, name: "Royal Bridal Set", price: "$5,600.00", image: `${import.meta.env.BASE_URL}images/058A0642-Edit.jpg`, category: "Bridal", metal: "White Gold", gemstone: "Diamond" },
        { id: 6, name: "Vintage Rose Ring", price: "$1,800.00", image: `${import.meta.env.BASE_URL}images/058A0416-Edit.jpg`, category: "Rings", metal: "Rose Gold", gemstone: "Ruby" },
        { id: 7, name: "Solitaire Pendant", price: "$950.00", image: `${import.meta.env.BASE_URL}images/058A0409-Edit.jpg`, category: "Necklaces", metal: "White Gold", gemstone: "Diamond" },
        { id: 8, name: "Diamond Studs", price: "$2,200.00", image: `${import.meta.env.BASE_URL}images/058A0404.jpg`, category: "Earrings", metal: "White Gold", gemstone: "Diamond" },
        { id: 9, name: "Sterling Cuff", price: "$450.00", image: `${import.meta.env.BASE_URL}images/058A0658-Edit.jpg`, category: "Bracelets", metal: "White Gold", gemstone: "None" }
    ];

    useEffect(() => {
        window.scrollTo(0, 0);
        const foundProduct = allProducts.find(p => p.id === parseInt(id));
        setProduct(foundProduct);
        setLoading(false);
    }, [id]);

    if (loading) return <div className="loader-fallback">Loading...</div>;
    if (!product) return (
        <div className="product-not-found">
            <Navbar />
            <div className="container" style={{ padding: '150px 20px', textAlign: 'center' }}>
                <h2>Product Not Found</h2>
                <Link to="/collections" className="btn primary-btn">Back to Collections</Link>
            </div>
            <Footer />
        </div>
    );

    const isWishlisted = wishlist.some(item => item.id === product.id);

    return (
        <div className="product-page">
            <Navbar />

            <div className="product-detail-container container">
                <div className="breadcrumb">
                    <Link to="/">Home</Link> / <Link to="/collections">Collections</Link> / <span>{product.name}</span>
                </div>

                <div className="product-main-grid">
                    <div className="product-gallery-full">
                        <div className="sticky-gallery">
                            <img src={product.image} alt={product.name} />
                        </div>
                    </div>

                    <div className="product-details-content">
                        <span className="subtitle">{product.category}</span>
                        <h1>{product.name}</h1>
                        <p className="product-price-large">{product.price}</p>

                        <div className="product-cta-group">
                            <button className="add-to-cart-btn-full" onClick={() => addToCart(product)}>
                                Add to Shopping Bag
                            </button>
                            <button
                                className={`wishlist-toggle-btn ${isWishlisted ? 'active' : ''}`}
                                onClick={() => toggleWishlist(product)}
                            >
                                <i className={isWishlisted ? "fas fa-heart" : "far fa-heart"}></i>
                                {isWishlisted ? "In Wishlist" : "Add to Wishlist"}
                            </button>
                        </div>

                        <div className="product-info-accordion">
                            <div className={`accordion-item ${activeAccordion === 0 ? 'active' : ''}`}>
                                <div className="accordion-header" onClick={() => setActiveAccordion(activeAccordion === 0 ? null : 0)}>
                                    <span>Description</span>
                                    <i className="fas fa-chevron-right"></i>
                                </div>
                                <div className="accordion-content">
                                    <p>Symbolizing the secrets of love, this romantic pendant features a locket-inspired heart motif, which can be easily reversed to face two different ways. On one side, a rhodium plated surface with a single heart-shaped crystal, and on the other side, a radiant setting of Swarovski Zirconia in the chatonnage style. The motif is suspended from a delicate gold-tone chain, which itself is embellished with small heart-shaped beads.</p>

                                    <div className="article-details" style={{ marginTop: '15px' }}>
                                        <p>Article no.: 5744127</p>
                                        <p>Collection: Idyllia</p>
                                        <p>Length (minimum - maximum): 42 - 49 cm</p>
                                        <p>Motif size: 2.6 x 1.9 cm</p>
                                        <p>Material: 18k gold finish, Cubic Zirconia</p>
                                        <p>Colour: White</p>
                                        <p>Clasp type: Lobster</p>
                                    </div>
                                </div>
                            </div>

                            <div className={`accordion-item ${activeAccordion === 1 ? 'active' : ''}`}>
                                <div className="accordion-header" onClick={() => setActiveAccordion(activeAccordion === 1 ? null : 1)}>
                                    <span><i className="fas fa-truck"></i> Shipping & returns</span>
                                    <i className="fas fa-chevron-right"></i>
                                </div>
                                <div className="accordion-content">
                                    <p>Complimentary express shipping on all orders. Returns accepted within 30 days of delivery.</p>
                                </div>
                            </div>

                            <div className={`accordion-item ${activeAccordion === 2 ? 'active' : ''}`}>
                                <div className="accordion-header" onClick={() => setActiveAccordion(activeAccordion === 2 ? null : 2)}>
                                    <span><i className="fas fa-magic"></i> Care & maintenance</span>
                                    <i className="fas fa-chevron-right"></i>
                                </div>
                                <div className="accordion-content">
                                    <p>To maintain the brilliance of your piece, avoid contact with water, perfumes, and lotions. Store in the original packaging when not in use.</p>
                                </div>
                            </div>

                            <div className={`accordion-item ${activeAccordion === 3 ? 'active' : ''}`}>
                                <div className="accordion-header" onClick={() => setActiveAccordion(activeAccordion === 3 ? null : 3)}>
                                    <span><i className="fas fa-gift"></i> Gift-giving services</span>
                                    <i className="fas fa-chevron-right"></i>
                                </div>
                                <div className="accordion-content">
                                    <p>Our signature packaging includes a luxury gift box and the option to add a personalized message.</p>
                                </div>
                            </div>

                            <div className="accordion-item static">
                                <a href="/contact" className="accordion-header">
                                    <span><i className="far fa-calendar-alt"></i> Book an appointment</span>
                                    <i className="fas fa-chevron-right"></i>
                                </a>
                            </div>
                        </div>

                        <div className="on-time-delivery">
                            <i className="fas fa-check-circle"></i> On-time delivery
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default ProductDetail;
