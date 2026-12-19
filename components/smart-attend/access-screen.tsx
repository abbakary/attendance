'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Activity, ArrowLeft, ArrowRight, Eye, EyeOff, ShieldCheck } from 'lucide-react'

type AccessScreenProps = { mode: 'login' | 'register' }

export function AccessScreen({ mode }: AccessScreenProps) {
  const registering = mode === 'register'
  const [showPassword, setShowPassword] = useState(false)
  const [message, setMessage] = useState('')
  const [role, setRole] = useState('School administrator')

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setMessage('This is a frontend demo. Account sign-in and registration will be enabled when the authentication service is connected.')
  }

  return (
    <main className="access-page">
      <aside className="access-aside"><Link href="/" className="marketing-brand"><span className="marketing-mark"><Activity size={19} /></span>smart<span>attend</span></Link><div className="access-message"><span className="marketing-eyebrow"><i /> YOUR SCHOOL, IN SYNC</span><h1>{registering ? <>Make room for<br /><em>a better school day.</em></> : <>Welcome back<br /><em>to your school.</em></>}</h1><p>Attendance, insight, and community—connected in a workspace designed for the people behind every school day.</p><div className="access-quote"><span><ShieldCheck size={17} /></span><strong>Thoughtful by design</strong><small>Clear tools for a connected school community.</small></div></div><span className="access-aside-foot">SMARTATTEND · SCHOOL PLATFORM</span></aside>
      <section className="access-content"><div className="access-mobile-brand"><Link href="/" className="marketing-brand"><span className="marketing-mark"><Activity size={19} /></span>smart<span>attend</span></Link></div><Link href="/" className="back-home"><ArrowLeft size={15} /> Back to home</Link><div className="access-form-wrap"><span className="access-kicker">{registering ? 'CREATE YOUR WORKSPACE' : 'SCHOOL WORKSPACE'}</span><h2>{registering ? 'Get started' : 'Sign in'}</h2><p>{registering ? 'Tell us a little about your school to get started.' : 'Enter your details to continue to your workspace.'}</p>{message && <div className="auth-demo-notice" role="status">{message}</div>}
        <form className="access-form" onSubmit={handleSubmit}>
          {registering && <><label>Your name<input name="name" placeholder="e.g. Sarah Kimaro" autoComplete="name" required /></label><label>School or organization<input name="school" placeholder="e.g. Greenfield Primary" required /></label><label>Your role<select name="role" value={role} onChange={(event) => setRole(event.target.value)}><option>School administrator</option><option>System provider</option><option>Teacher</option><option>Parent or guardian</option><option>Student</option><option>Staff member</option></select></label></>}
          <label>Email address<input name="email" type="email" placeholder="you@school.org" autoComplete="email" required /></label>
          <label>Password<span className="password-control"><input name="password" type={showPassword ? 'text' : 'password'} placeholder={registering ? 'At least 8 characters' : 'Enter your password'} minLength={8} autoComplete={registering ? 'new-password' : 'current-password'} required /><button type="button" aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></span></label>
          {!registering && <div className="access-options"><label className="remember-control"><input type="checkbox" /> Keep me signed in</label><button type="button" onClick={() => setMessage('Password recovery will be available once the authentication service is connected.')}>Forgot password?</button></div>}
          <button className="access-submit" type="submit">{registering ? 'Create account' : 'Sign in'} <ArrowRight size={16} /></button>
        </form>
        <div className="access-divider"><span>PREVIEW WITHOUT AN ACCOUNT</span></div><Link href="/dashboard" className="demo-entry">Explore the sample workspace <ArrowRight size={15} /></Link><p className="access-switch">{registering ? 'Already have an account?' : 'New to SmartAttend?'} <Link href={registering ? '/login' : '/register'}>{registering ? 'Sign in' : 'Create a school workspace'}</Link></p>
      </div><div className="access-legal">Demo experience · Sample school data only</div></section>
    </main>
  )
}
