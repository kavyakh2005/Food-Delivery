import { Link, useNavigate } from "react-router-dom";
import { FaBuilding, FaUser, FaPhone, FaEnvelope, FaLock, FaMapMarkerAlt } from "react-icons/fa";
import axios from "axios";
import { toast } from "react-toastify";

const PartnerRegister = () => {
  const navigate = useNavigate()
  const notify = (msg ,flag)=> toast(msg , {type:flag ? "success": "error"});

  async function submitHandler(e) {
    e.preventDefault();

    const name = e.target.businessName.value;
    const contactName = e.target.contactName.value;
    const phone = e.target.phone.value;
    const email = e.target.email.value
    const password = e.target.password.value;
    const address = e.target.address.value;


    await axios.post(import.meta.env.VITE_FOOD_PARTNER_REGISTER_API, {
      name,
      contactName,
      phone,
      email,
      password,
      address,
    }, {
      withCredentials: true,
    })
    .then((response)=>{
      // console.log(response)
      notify(response?.data?.message , "success")
      navigate('/create-food');
    })
    .catch((error)=>{
      console.log(error.response)
      notify(error?.response?.data?.message )
    })

  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 p-4">
      <div className="bg-white/90 backdrop-blur-lg shadow-2xl rounded-2xl w-full max-w-lg p-8">

        {/* Header */}
        <header className="text-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Partner Sign Up</h1>
          <p className="text-gray-500 mt-1">Grow your business with our platform.</p>
        </header>

        {/* Switch Navigation */}
        <nav className="text-center text-gray-600 text-sm mb-6">
          <strong className="font-semibold">Switch:</strong>{" "}
          <Link to="/user/register" className="text-purple-600 hover:underline">User</Link> •{" "}
          <Link to="/food-partner/register" className="text-purple-600 hover:underline">Food Partner</Link>
        </nav>

        {/* Form */}
        <form className="space-y-5" method="post" onSubmit={submitHandler}>
          {/* Business Name */}
          <div className="relative">
            <FaBuilding className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              name="businessName"
              placeholder="Business Name"
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 placeholder:text-black text-black"
            />
          </div>

          {/* Contact & Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="relative">
              <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                name="contactName"
                placeholder="Contact Name"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 placeholder:text-black text-black"
              />
            </div>
            <div className="relative">
              <FaPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="tel"
                name="phone"
                placeholder="+1 555 123 4567"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 placeholder:text-black text-black"
              />
            </div>
          </div>

          {/* Email */}
          <div className="relative">
            <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="email"
              name="email"
              placeholder="business@example.com"
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 placeholder:text-black text-black"
            />
          </div>

          {/* Password */}
          <div className="relative">
            <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="password"
              name="password"
              placeholder="Create password"
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 placeholder:text-black text-black"
            />
          </div>

          {/* Address */}
          <div className="relative">
            <FaMapMarkerAlt className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              name="address"
              placeholder="123 Market Street"
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 placeholder:text-black text-black"
            />
            <p className="text-gray-400 text-sm mt-1">
              Full address helps customers find you faster.
            </p>
          </div>

          {/* Submit Button */}
          <button
            className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold text-lg shadow-lg hover:opacity-90 transition"
          >
            Create Partner Account
          </button>
        </form>

        {/* Footer */}
        <div className="text-center text-gray-500 text-sm mt-6">
          Already a partner?{" "}
          <Link to="/food-partner/login" className="text-purple-600 hover:underline">
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PartnerRegister;
