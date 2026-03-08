import React from 'react'
import AuthCard from '../../components/AuthCard'
import Input from '../../components/Input'
import Button from '../../components/Button'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'; 

export default function UserRegister() {
  const navigate = useNavigate();
  // console.log(import.meta.env)
  const notify = (msg, flag) => toast(msg, { type: flag ? "success" : "error" });

  async function handleSubmit(e) {
    e.preventDefault()
    const fullName = e.target.fullName.value
    const email = e.target.email.value;
    const password = e.target.password.value;


    await axios.post(`${import.meta.env.VITE_USER_REGISTER_API}`, {
      fullName,
      email,
      password,
    }, {
      withCredentials: true,
    }).then((response) => {
        notify(response?.data?.message , "success")
      
    }).catch((error) => {
      console.log(error?.response?.data?.message)
      notify(error?.response?.data?.message , "error")
    })

    navigate("/");  
  }



  return (
    <AuthCard title="Create account" subtitle="Register as a user">
      <form className="mt-2 space-y-4" onSubmit={handleSubmit}>
        <Input label="Full name" placeholder="John Doe" name="fullName" />
        <Input label="Email" placeholder="you@example.com" name="email" />
        <div className="grid grid-cols-1 gap-4">
          <Input label="Password" type="password" placeholder="••••••••" name="password" />
          {/* <Input label="Confirm" type="password" placeholder="••••••••" /> */}
        </div>

        <div className="pt-2">
          <Button>Create account</Button>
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
        Already have an account? <a href="/user/login" className="text-slate-900 dark:text-slate-100 font-medium">Sign in</a>
      </div>

      <div className="mt-3 text-xs text-slate-400">Or register as a <a href="/food-partner/register" className="text-slate-900 dark:text-slate-100 font-medium">Food Partner</a></div>
    </AuthCard>
  )
} 
