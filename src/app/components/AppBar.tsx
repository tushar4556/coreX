"use client";

import { VT323 } from "next/font/google";
import { PrimaryButton } from "./Button";
import { signOut, useSession, signIn } from "next-auth/react";


const VT323Font = VT323({
  variable: "--font-vt323",
  subsets: ["latin"],
  weight: ["400"],
});

export const AppBar = () => {
    const session = useSession();
    return (
        <div className={`w-full h-16 border-b border-gray-300 flex  justify-between items-center px-4`}>
            <p className={`${VT323Font.className} text-4xl`}>CoreX</p>
            <div>
                {session.data?.user ? <PrimaryButton onClick={
                    () => {
                        signOut();
                    }
                }>Sign Out</PrimaryButton> : <PrimaryButton onClick={
                    () => {
                       signIn("google");
                    }
                }>Sign In</PrimaryButton>
                }
            </div>
        </div>
    )
}