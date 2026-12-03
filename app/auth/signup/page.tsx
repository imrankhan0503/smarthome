import Link from "next/link"
import SignupForm from "./form"


const SignupPage = () => {

    return (
        <div className="auth-card">
            <h1 className="auth-title">Create your account</h1>
            <p className="auth-subtitle">Start managing your smart home in minutes</p>

            <SignupForm />

            <p className="auth-switch">
                Already have an account?{" "}
                <Link href="/auth/login" className="auth-link">Log in</Link>
            </p>
        </div>
    )
}

export default SignupPage
