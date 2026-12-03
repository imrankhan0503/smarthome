import { LogOut } from "@/actions/logout-action"
import { createClient } from "@/lib/supabase/serverClient"
import Link from "next/link"
// Renamed to LogOutIcon so it does not clash with the LogOut server action
import { LogOut as LogOutIcon } from "lucide-react"


const AccountList = async() => {

    const supabase = await createClient()

    const {data: {user}, error } = await supabase.auth.getUser()

    return (
        <div aria-label="Account" className="flex gap-3">
            {user ? 
            <>
            <form action={LogOut}>
            <button type="submit" className="logout-button">
                <LogOutIcon className="h-4 w-4" aria-hidden="true" />
                Logout
            </button>
            </form>
            </>
            :
            <>
            <Link className="login-links" href="/auth/login">Login</Link>
            <Link className="register-links" href="/auth/signup">Sign up</Link>
            </>
            }
        </div>
    )
}

export default AccountList
