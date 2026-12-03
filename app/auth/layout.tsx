import Image from "next/image"
import Link from "next/link"
import { House, Lightbulb, ShieldCheck, Thermometer, Zap } from "lucide-react"

const features = [
    { icon: Lightbulb, text: "Control lights and devices in every room" },
    { icon: Zap, text: "Follow your energy use in real time" },
    { icon: ShieldCheck, text: "Get alerts when something happens at home" },
]

// Split screen: purple welcome panel on the left (large screens only), form on the right
const AuthLayout = ({ children }: { children: React.ReactNode }) => {

    return (
        <div className="auth-page">
            <aside className="auth-side">
                {/* Soft background circles that drift slowly */}
                <div className="auth-blob -right-24 -top-24 h-72 w-72" aria-hidden="true" />
                <div className="auth-blob -bottom-32 -left-20 h-80 w-80 [animation-delay:-6s]" aria-hidden="true" />

                <Link href="/" className="auth-logo">
                    <House aria-hidden="true" />
                    SmartHome
                </Link>

                <div className="relative">
                    <h2 className="auth-side-title">
                        Your whole home,
                        <br />
                        in one place.
                    </h2>
                    <ul className="mt-5 space-y-3">
                        {features.map(({ icon: Icon, text }, index) => (
                            <li
                                key={text}
                                className="auth-feature"
                                style={{ animationDelay: `${200 + index * 150}ms` }}
                            >
                                <span className="auth-feature-icon">
                                    <Icon className="h-4 w-4" aria-hidden="true" />
                                </span>
                                {text}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Illustration "Sweet Home" by unDraw (free licence) with two floating "live device" cards */}
                <div className="auth-showcase" aria-hidden="true">
                    <div className="auth-illustration">
                        <Image src="/welcome.svg" alt="" width={960} height={749} unoptimized className="auth-illustration-img" />
                    </div>

                    <div className="auth-chip -left-6 top-6">
                        <span className="auth-chip-icon bg-amber-100 text-amber-600">
                            <Lightbulb className="h-4 w-4" />
                        </span>
                        <span>
                            <span className="block text-xs text-muted">Living room</span>
                            Lights on
                        </span>
                        <span className="auth-chip-toggle" />
                    </div>

                    <div className="auth-chip -right-6 bottom-8 [animation-delay:-3s]">
                        <span className="auth-chip-icon bg-accent-soft text-accent">
                            <Thermometer className="h-4 w-4" />
                        </span>
                        <span>
                            <span className="block text-xs text-muted">Bedroom</span>
                            21.5°C
                        </span>
                    </div>
                </div>
            </aside>

            <div className="auth-main">
                <Link href="/" className="auth-logo-mobile">
                    <House aria-hidden="true" />
                    SmartHome
                </Link>
                {children}
            </div>
        </div>
    )
}

export default AuthLayout
