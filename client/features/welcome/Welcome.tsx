"use client";
import React, { useState } from "react";
import Login from "../auth/Login";

const Welcome = () => {
    const [isVisible, setIsVisible] = useState(true);

    const timer = setTimeout(() => {
        setIsVisible(false);

        return () => clearTimeout(timer);
    }, 3000);

    return (
        <div className="w-screen h-screen bg-yellow-900 flex flex-col justify-center items-center">
            {isVisible ? (
                <>
                    <div className="bg-amber-50 p-10 rounded-full shadow-md"></div>
                    <h1 className="text-xl font-bold text-neutral-200 mt-5">
                        Agami Somobai Somiti
                    </h1>
                    {/* progress bar  */}
                    <div className="w-1/2 h-2 bg-neutral-200 rounded-full mt-4"></div>
                </>
            ) : (
                <Login />
            )}
        </div>
    );
};

export default Welcome;
