import React, { useRef } from 'react';
import ProductCard from './ProductCard';

const Featured = () => {
    const carouselRef = useRef(null);
    const [canScrollLeft, setCanScrollLeft] = React.useState(false);
    const [canScrollRight, setCanScrollRight] = React.useState(true);

    const products = [
        {
            id: 1,
            name: "Sapphire Halo Ring",
            price: "$1,250.00",
            image: `${import.meta.env.BASE_URL}images/058A0402.jpg`
        },
        {
            id: 2,
            name: "Pearl Drop Necklace",
            price: "$890.00",
            image: `${import.meta.env.BASE_URL}images/058A0411-Edit.jpg`
        },
        {
            id: 3,
            name: "Gold Link Bracelet",
            price: "$2,100.00",
            image: `${import.meta.env.BASE_URL}images/058A0661-Edit.jpg`
        },
        {
            id: 4,
            name: "Diamond Stud Earrings",
            price: "$1,500.00",
            image: `${import.meta.env.BASE_URL}images/058A0416-Edit.jpg`
        },
        {
            id: 5,
            name: "Rose Gold Pendant",
            price: "$750.00",
            image: `${import.meta.env.BASE_URL}images/058A0413-Edit.jpg`
        },
        {
            id: 6,
            name: "Vintage Wedding Band",
            price: "$1,800.00",
            image: `${import.meta.env.BASE_URL}images/058A0638-Edit.jpg`
        },
        {
            id: 7,
            name: "Emerald Cut Ring",
            price: "$2,400.00",
            image: `${import.meta.env.BASE_URL}images/058A0642-Edit.jpg`
        },
        {
            id: 8,
            name: "Crystal Drop Earrings",
            price: "$650.00",
            image: `${import.meta.env.BASE_URL}images/058A0417-Edit.jpg`
        }
    ];

    const checkScroll = () => {
        if (carouselRef.current) {
            const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
            setCanScrollLeft(scrollLeft > 10);
            setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 10);
        }
    };

    React.useEffect(() => {
        const carousel = carouselRef.current;
        if (carousel) {
            carousel.addEventListener('scroll', checkScroll);
            // Initial check
            checkScroll();
            // Check after images load/resize
            window.addEventListener('resize', checkScroll);
        }
        return () => {
            if (carousel) carousel.removeEventListener('scroll', checkScroll);
            window.removeEventListener('resize', checkScroll);
        };
    }, []);

    const scroll = (direction) => {
        if (carouselRef.current) {
            const { scrollLeft, clientWidth } = carouselRef.current;
            const scrollTo = direction === 'left'
                ? scrollLeft - clientWidth
                : scrollLeft + clientWidth;

            carouselRef.current.scrollTo({
                left: scrollTo,
                behavior: 'smooth'
            });
        }
    };

    return (
        <section className="featured">
            <div className="section-header">
                <span className="subtitle">Curated</span>
                <h2>New Arrivals</h2>
                <div className="line"></div>
            </div>

            <div className="carousel-wrapper">
                {canScrollLeft && (
                    <button className="carousel-nav prev" onClick={() => scroll('left')}>
                        <i className="fas fa-chevron-left"></i>
                    </button>
                )}

                <div className="product-carousel" ref={carouselRef}>
                    {products.map(product => (
                        <ProductCard key={product.id} {...product} />
                    ))}
                </div>

                {canScrollRight && (
                    <button className="carousel-nav next" onClick={() => scroll('right')}>
                        <i className="fas fa-chevron-right"></i>
                    </button>
                )}
            </div>
        </section>
    );
};

export default Featured;
