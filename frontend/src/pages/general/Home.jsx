import React, { useState } from 'react'
import Button from '../../components/Button'
import { useRef } from 'react';
import { useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';

const mockVideos = [
  {
    id: 1,
    videoUrl: 'https://ik.imagekit.io/q90fruuf0/f1735117-6fda-449b-9d8c-c0a3de793a4e_D_fiBri0L?updatedAt=1770112267003',
    description: 'Delicious biryani from our premium restaurant partner',
    storeName: 'Royal Biryani House',
  },
  {
    id: 2,
    videoUrl: 'https://ik.imagekit.io/q90fruuf0/f1735117-6fda-449b-9d8c-c0a3de793a4e_D_fiBri0L?updatedAt=1770112267003',
    description: 'Fresh sushi prepared by expert chefs daily',
    storeName: 'Sakura Sushi',
  },
  {
    id: 3,
    videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    description: 'Crispy pizza with authentic Italian flavors',
    storeName: 'Pizza Palazzo',
  },
]

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const videoRefs = useRef([])
  const [video, setVideo] = useState([])

  const handleVisitStore = (storeName) => {
    console.log(`Visiting store: ${storeName}`)
    // Navigate to store details page
  }

  // 🔥 AUTO PLAY / PAUSE LOGIC
  useEffect(() => {
    videoRefs.current.forEach((video, index) => {
      if (!video) return

      if (index === currentIndex) {
        video.play().catch(() => { })
      } else {
        video.pause()
        video.currentTime = 0
      }
    })
  }, [currentIndex])

  useEffect(() => {
    axios.get(import.meta.env.VITE_USER_CONTENT_API ,{
      withCredentials:true,
    })
      .then((response) => {
        setVideo(response.data.foodItems);
      })
      .catch((error) => {
        console.log(error)
      })
  })

  return (
    <div className="min-h-screen w-screen overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4 md:p-6 lg:p-8">
      {/* Video Container with Snap Scrolling */}
      <div
        className="relative h-screen w-full md:h-[500px] md:max-w-sm lg:h-[600px] lg:max-w-md overflow-y-scroll snap-y snap-mandatory scroll-smooth rounded-2xl overflow-hidden shadow-2xl"
        style={{
          scrollBehavior: 'smooth',
          scrollSnapType: 'y mandatory',
        }}
        onScroll={(e) => {
          const container = e.target
          const clientHeight = container.clientHeight;
          const index = Math.round(container.scrollTop / clientHeight);
          setCurrentIndex(Math.min(index, video.length - 1))
        }}
      >
        {video.map((item, index) => (
          <div
            key={item._id}
            className="relative h-screen lg:h-[600px] w-full flex-shrink-0 snap-start"
            style={{
              scrollSnapAlign: 'start',
            }}
          >
            {/* Video Background */}
            <video
              src={item.video}
              ref={(el) => (videoRefs.current[index] = el)}
              className="h-full w-full object-cover"
              autoPlay={video.id === video[currentIndex]?.id}
              muted
              loop
              playsInline
              preload='metadata'
            />

            {/* Dark Overlay for Better Text Visibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />

            {/* Description and Button Overlay - Bottom */}
            <div className="absolute bottom-0 left-0 right-0 p-4 z-10">
              {/* Description */}
              <p className="text-white text-sm mb-3 line-clamp-2 leading-5">
                {item.description}
              </p>

              {/* Visit Store Button */}
              <Link to={"/food-partner/"+item.foodPartner}>
                <button
                  // onClick={() => handleVisitStore(video.storeName)}
                  className="w-full bg-red-500 hover:bg-red-600 transition-colors text-white font-semibold py-3 px-4 rounded-lg active:scale-95 transform duration-75"
                >
                  Visit Store
                </button>
              </Link>

            </div>

            {/* Store Name Badge (Optional) */}
            <div className="absolute top-4 left-4 bg-black bg-opacity-50 text-white px-3 py-1 rounded-full text-sm font-medium z-10">
              {video.storeName}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
