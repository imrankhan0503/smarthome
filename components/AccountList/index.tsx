import Link from "next/link"


const AccountList = () => {

    return (
        <nav aria-label="Account" className="flex gap-3">
            <Link className="login-links" href="/auth/login">Login</Link>
            <Link className="register-links" href="/auth/signup">Sign up</Link>
        </nav>
    )
}

export default AccountList
