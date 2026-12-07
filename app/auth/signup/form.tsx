'use client'

import { signUpSchemas } from "@/actions/schemas"
import { SignUp } from "@/actions/signup-action"
import ErrorMessage from "@/components/ErrorMessage"
import { zodResolver } from "@hookform/resolvers/zod"
import { useMutation } from "@tanstack/react-query"
import { LockKeyhole, Mail, User } from "lucide-react"
import { useForm } from "react-hook-form"


const SignupForm = () => {

    const {register, handleSubmit, formState: {errors}} = useForm({
        resolver: zodResolver(signUpSchemas)
    })

    const {mutate, error, isPending} = useMutation({
        mutationFn: SignUp
    })

    return (
        
        <form onSubmit={handleSubmit((value) => mutate(value))} className="auth-form" noValidate>
            <div>
                <label htmlFor="username" className="auth-label">Username</label>
                <div className="relative">
                    <User className="auth-input-icon" aria-hidden="true" />
                    <input id="username" {...register("username")} type="text" autoComplete="username" placeholder="Your name" className="auth-input" />
                </div>
                <p className="text-left">
                 {errors.username && <ErrorMessage error={errors.username.message!} />}
                </p>
            </div>

            <div>
                <label htmlFor="email" className="auth-label">Email</label>
                <div className="relative">
                    <Mail className="auth-input-icon" aria-hidden="true" />
                    <input id="email" {...register("email")} type="email" autoComplete="email" placeholder="you@example.com" className="auth-input" />
                </div>
                <p className="text-left">
                    {errors.email && <ErrorMessage error={errors.email.message!}/>}
                </p>
            </div>

            <div>
                <label htmlFor="password" className="auth-label">Password</label>
                <div className="relative">
                    <LockKeyhole className="auth-input-icon" aria-hidden="true" />
                    <input id="password" {...register("password")} type="password" autoComplete="new-password" placeholder="At least 6 characters" className="auth-input" />
                </div>
                <p className="text-left">
                    {errors.password && <ErrorMessage error={errors.password.message!} />}
                </p>
            </div>

            <button type="submit" className="auth-button" disabled={isPending}>
                {isPending ? "Creating account..." : "Create account"}
            </button>
            {error && <ErrorMessage error={error.message} />}
        </form>
    )
}

export default SignupForm
