import React, { useEffect, useState } from 'react'
import { FaEdit, FaStar, FaUtensils } from 'react-icons/fa'
import { useParams } from 'react-router-dom'
import axios from 'axios'

export default function Profile() {
  const { id } = useParams()
  console.log("ID:", id)
  const [profile, setProfile] = useState(null)


  const foods = [
    { id: 1, name: 'Paneer Butter Masala', price: '₹220', img: 'https://source.unsplash.com/collection/190727/400x300' },
    { id: 2, name: 'Veg Biryani', price: '₹180', img: 'https://source.unsplash.com/collection/1424340/400x300' },
    { id: 3, name: 'Masala Dosa', price: '₹120', img: 'https://source.unsplash.com/collection/888146/400x300' },
  ]

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_FOOD_PARTNER_GET_BY_ID_API}${id}`, { withCredentials: true })
      .then(response => {
        console.log(response)
        setProfile(response.data.foodPartner)
      })
      .catch((error) => {
        console.log(error)
      })
  }, [id])

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-10 md:py-16">
        <div className="md:flex md:items-center md:justify-center">
          <div className="w-full md:w-3/4 lg:w-2/3">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden md:transform md:-translate-y-6">
              <div className="p-6 md:p-8">
                {/* <div className="  md:flex md:items-center ">
                  <div className="flex-shrink-0">
                    <div className="h-28 w-28 rounded-full bg-gradient-to-tr from-green-400 to-blue-500 flex items-center justify-center text-white text-2xl font-semibold">
                      FP
                    </div>
                  </div>
                  <div className="mt-4 md:mt-0 md:ml-6 flex-1">
                    <div className="flex items-center justify-between">
                      <div>
                        <h2 className="text-2xl font-semibold text-gray-800">{profile?.name}</h2>
                        <p className="text-sm text-gray-500">Restaurant / Cloud Kitchen</p>
                      </div>
                    </div>

                    <div className="mt-4 flex items-center space-x-4">
                      <div className="flex items-center text-yellow-500">
                        <FaStar />
                        <span className="ml-2 font-medium text-gray-700">4.6</span>
                        <span className="ml-1 text-sm text-gray-500">(1.2k)</span>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <FaUtensils />
                        <span className="ml-2 text-sm text-gray-600">Open • 10:00 AM - 10:00 PM</span>
                      </div>
                    </div>
                  </div>
                </div> */}
                <div className="flex flex-col items-center md:flex-row md:items-center md:justify-center md:space-x-6">
                  {/* Avatar */}
                  <div className="flex-shrink-0">
                    <div className="h-28 w-28 rounded-full bg-gradient-to-tr from-green-400 to-blue-500 flex items-center justify-center text-white text-2xl font-semibold">
                      FP
                    </div>
                  </div>

                  {/* Info */}
                  <div className="mt-4 md:mt-0 flex flex-col items-center md:items-start">
                    <h2 className="text-2xl font-semibold text-gray-800">{profile?.name}</h2>
                    <p className="text-sm text-gray-500">Restaurant / Cloud Kitchen</p>

                    {/* Stats */}
                    <div className="mt-4 flex flex-col md:flex-row md:space-x-6 items-center md:items-start space-y-2 md:space-y-0">
                      <div className="flex items-center text-yellow-500">
                        <FaStar />
                        <span className="ml-2 font-medium text-gray-700">4.6</span>
                        <span className="ml-1 text-sm text-gray-500">(1.2k)</span>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <FaUtensils />
                        <span className="ml-2 text-sm text-gray-600">Open • 10:00 AM - 10:00 PM</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 bg-gray-50 rounded-lg text-center">
                    <div className="text-xl font-semibold text-gray-800">120+</div>
                    <div className="text-sm text-gray-500">Orders Today</div>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg text-center">
                    <div className="text-xl font-semibold text-gray-800">50</div>
                    <div className="text-sm text-gray-500">Menu Items</div>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg text-center">
                    <div className="text-xl font-semibold text-gray-800">4.6</div>
                    <div className="text-sm text-gray-500">Average Rating</div>
                  </div>
                </div>

                <div className="mt-6">
                  <h3 className="text-lg font-medium text-gray-800">About</h3>
                  <p className="mt-2 text-sm text-gray-600">We serve delicious home-style meals prepared with fresh ingredients. Fast delivery and excellent taste — a favorite in the neighborhood.</p>
                </div>

                <div className="mt-6">
                  <h3 className="text-lg font-medium text-gray-800">Menu</h3>
                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {foods.map(food => (
                      <div key={food.id} className="bg-white border rounded-lg overflow-hidden shadow-sm">
                        <div className="h-36 bg-gray-100">
                          <img src={food.img} alt={food.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="p-3">
                          <div className="flex items-center justify-between">
                            <div className="font-medium text-gray-800">{food.name}</div>
                            <div className="text-sm text-gray-600">{food.price}</div>
                          </div>
                          <div className="mt-3 flex items-center justify-between">
                            <button className="text-sm text-white bg-green-600 px-3 py-1 rounded-md">Add</button>
                            <button className="text-sm text-gray-500 hover:text-gray-700">Details</button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

