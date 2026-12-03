import { CircleAlert } from "lucide-react"


// Shows a short red error message with an icon.
// role="alert" makes screen readers read the message out loud when it appears.
// It is a <span>, so it is also valid inside a <p>.
const ErrorMessage = ({error}: {error: string}) => {

    // NEXT_REDIRECT is not a real error: Next.js uses it internally when redirect() runs
    if (!error || error === "NEXT_REDIRECT") return null

    return (
        <span role="alert" className="error-message">
            <CircleAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
            {error}
        </span>
    )
}

export default ErrorMessage
