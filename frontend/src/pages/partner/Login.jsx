import React from 'react'
import AuthCard from '../../components/AuthCard'
import Input from '../../components/Input'
import Button from '../../components/Button'
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

export default function PartnerLogin() {

  const notify = (msg, flag) => toast(msg, { type: flag ? "success" : "error" });
  const navigate = useNavigate();

  async function submitHandler(e) {
    e.preventDefault();

    const email = e.target.email.value;
    console.log(email)
    const password = e.target.password?.value
    console.log(password)

    await axios.post(`${import.meta.env.VITE_FOOD_PARTNER_LOGIN_API}`, {
      email,
      password
    }, {
      withCredentials: true,
    })
      .then((response) => {
        notify(response.data.message, "success")
        navigate('/create-food');
      })
      .catch((error) => {
        notify(error.response.data.message, "error")
      })
  }

  return (
    <AuthCard title="Partner Sign in" subtitle="Sign in to your partner account">
      <form className="mt-2 space-y-4" onSubmit={submitHandler} method='post'>
        <Input label="Email" placeholder="you@restaurant.com" name="email" />
        <Input label="Password" type="password" placeholder="••••••" name="password" />

        <div className="flex items-center justify-between text-sm">
          <label className="inline-flex items-center gap-2 text-slate-700 dark:text-slate-300">
            {/* <input type="checkbox" className="h-4 w-4 rounded border-slate-300 dark:border-slate-600" /> */}
            {/* Remember me */}
          </label>
          <a href="#" className="text-slate-500 dark:text-slate-400">Forgot?</a>
        </div>

        <div>
          <Button variant="amber">Sign in</Button>
        </div>

        <div className="flex items-center gap-3 mt-4">
          <div className="h-px flex-1 bg-slate-200 dark:bg-slate-700"></div>
          <div className="text-xs text-slate-400">Or continue with</div>
          <div className="h-px flex-1 bg-slate-200 dark:bg-slate-700"></div>
        </div>

        <div className="grid grid-cols-2 gap-3 mt-3">
          <button type="button" className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800">Google</button>
          <button type="button" className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800">GitHub</button>
        </div>
      </form>

      <div className="mt-4 text-sm text-slate-500 dark:text-slate-400">
        New here? <a href="/food-partner/register" className="text-slate-900 dark:text-slate-100 font-medium">Create partner account</a>
      </div>

      <div className="mt-3 text-xs text-slate-400">Or sign in as a <a href="/user/login" className="text-slate-900 dark:text-slate-100 font-medium">User</a></div>
    </AuthCard>
  )
} 
