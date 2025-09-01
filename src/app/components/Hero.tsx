'use client'

import { signIn } from "next-auth/react"
import { useSession } from "next-auth/react"
import { SecondaryButton } from "./Button"
import { useRouter } from "next/navigation"


export const Hero = () => { 

    const session = useSession();
    const router = useRouter()
    return (
        <div className="mt-6 flex flex-col gap-3 items-center ">
            <h1 className="text-5xl font-bold mb-4">Welcome to <span className="text-blue-500"> CoreX </span></h1>
            <p className="text-3xl font-bold">Your Gateway to <span className="text-purple-400">Effortless</span> Crypto Trading </p>
            <div className="mt-4 flex flex-col gap-3 items-center">
                <p className="text-xl text-gray-400">create a frictionless wallet with just a google account</p>
                {session.data?.user ? <SecondaryButton onClick={() => router.push('/dashboard')}>Go to the dashboard</SecondaryButton> : 
                <SecondaryButton onClick={() => signIn("google")}>Sign in with Google</SecondaryButton>}
            </div>
        </div>
    )
}