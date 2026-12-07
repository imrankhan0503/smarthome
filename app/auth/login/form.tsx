'use client'


import { LogIn } from "@/actions/login-action"
import { logInSchemas } from "@/actions/schemas"
import ErrorMessage from "@/components/ErrorMessage"
import { zodResolver } from "@hookform/resolvers/zod"
import { useMutation } from "@tanstack/react-query"
import { LockKeyhole, Mail } from "lucide-react"
import { useForm } from "react-hook-form"

const LoginForm = () => {

    const {register, handleSubmit, formState: {errors}} = useForm({
        resolver: zodResolver(logInSchemas)
    })

    const {mutate, error, isPending} = useMutation({
        mutationFn: LogIn
    })

    return (
        
        <form onSubmit={handleSubmit((value) => mutate(value))} className="auth-form" noValidate>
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
                    <input id="password" {...register("password")} type="password" autoComplete="current-password" placeholder="Your password" className="auth-input" />
                </div>
                <p className="text-left">
                    {errors.password && <ErrorMessage error={errors.password.message!} />}
                </p>
            </div>

            <button type="submit" className="auth-button" disabled={isPending}>
                {isPending ? "Logging in..." : "Log in"}
            </button>
            {error && <ErrorMessage error={error.message}/>}
        </form>
    )
}

export default LoginForm
