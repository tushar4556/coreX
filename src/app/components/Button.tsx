export const PrimaryButton = ({children, onClick}: {
    children: React.ReactNode,
    onClick?: () => void
}) => {
    return (
        <button onClick={onClick} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition">
            {children}
        </button>
    )
}

export const SecondaryButton = ({children, onClick}: {
    children: React.ReactNode,
    onClick?: () => void
}) => {
    return (
        <button onClick={onClick} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition">
            {children}
        </button>
    )
}