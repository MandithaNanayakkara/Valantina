import { useEffect, useRef } from 'react'
import heroVideo from '../assets/valentina5.mp4'

const Hero = () => {
    const contentRef = useRef(null)
    const videoRef = useRef(null)

    useEffect(() => {
        // Handle entry animations
        const timer = setTimeout(() => {
            if (contentRef.current) {
                contentRef.current.classList.add('visible')
            }
        }, 2600)

        // Crop the last 4 seconds of the video
        const video = videoRef.current
        if (video) {
            const handleTimeUpdate = () => {
                if (video.duration) {
                    const cropTime = video.duration - 4
                    if (video.currentTime >= cropTime) {
                        video.currentTime = 0
                        video.play()
                    }
                }
            }
            video.addEventListener('timeupdate', handleTimeUpdate)
            return () => {
                clearTimeout(timer)
                video.removeEventListener('timeupdate', handleTimeUpdate)
            }
        }

        return () => clearTimeout(timer)
    }, [])

    return (
        <header id="home" className="hero">
            <video
                ref={videoRef}
                className="hero-video"
                autoPlay
                muted
                loop
                playsInline
            >
                <source src={heroVideo} type="video/mp4" />
                Your browser does not support the video tag.
            </video>
            <div className="hero-overlay"></div>
            <div className="hero-content" ref={contentRef}>
                <h2 className="animate-up">Timeless Elegance</h2>
                <h1 className="animate-up delay-1">The Essence of <br /><span>Luxury</span></h1>
                <p className="animate-up delay-2">Handcrafted jewellery designed to capture the beauty of your most cherished moments.</p>
                <a href="#collections" className="btn primary-btn animate-up delay-3">Explore Collections</a>
            </div>
            <div className="scroll-indicator">
                <div className="mouse"></div>
                <p>Scroll</p>
            </div>
        </header>
    )
}

export default Hero
