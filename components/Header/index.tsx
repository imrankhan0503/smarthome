import Link from "next/link"
import { House } from "lucide-react"
import AccountList from "../AccountList"

const Header = () => {

    return (
      <header className="header">
        <div className="header-inner">
          <Link href="/" className="logo">
            <House aria-hidden="true" />
            SmartHome
          </Link>
          <AccountList />
        </div>
      </header>
    )
}

export default Header
