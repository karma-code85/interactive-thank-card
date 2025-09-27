import React from "react";
export default function BtnLink({text,src}){
    // cont edit=""
    return (
        <button className="rounded-full  p-3 bg-gray-700 hover:bg-gray-500">
            {src && <img src={src} alt="icon" className="w-5 h-5"/>}
            {text}
        </button>
    )
}