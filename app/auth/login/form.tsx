'use client'

import { LockKeyhole, Mail } from "lucide-react"

const LoginForm = () => {

    return (
        
        <form className="auth-form" onSubmit={(e) => e.preventDefault()} noValidate>
            <div>
                <label htmlFor="email" className="auth-label">Email</label>
                <div className="relative">
                    <Mail className="auth-input-icon" aria-hidden="true" />
                    <input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" className="auth-input" />
                </div>
            </div>

            <div>
                <label htmlFor="password" className="auth-label">Password</label>
                <div className="relative">
                    <LockKeyhole className="auth-input-icon" aria-hidden="true" />
                    <input id="password" name="password" type="password" autoComplete="current-password" placeholder="Your password" className="auth-input" />
                </div>
            </div>

            <button type="submit" className="auth-button">Log in</button>
        </form>
    )
}

export default LoginForm
