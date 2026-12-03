import Header from "@/components/Header"
import Footer from "@/components/Footer"

// Layout for the main app pages: header on top, footer at the bottom
const MainLayout = ({ children }: { children: React.ReactNode }) => {

    return (
        <>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
        </>
    )
}

export default MainLayout
