import Link from "next/link"
import LoginForm from "./form"


const LoginPage = () => {

    return (
        <div className="auth-card">
            <h1 className="auth-title">Welcome back</h1>
            <p className="auth-subtitle">Log in to control your smart home</p>

            <LoginForm />

            <p className="auth-switch">
                Don&apos;t have an account?{" "}
                <Link href="/auth/signup" className="auth-link">Sign up</Link>
            </p>
        </div>
    )
}

export default LoginPage
