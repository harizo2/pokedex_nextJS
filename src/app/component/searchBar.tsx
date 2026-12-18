"use client";
import React from "react";

interface searchItem{
    search: string,
    setSearch : React.Dispatch<React.SetStateAction<string>>;
}

export default function SearchBar({search, setSearch}: searchItem){
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>{setSearch(e.target.value)}

    return(
        <div className="input">
            <input type="search" placeholder="Search..." value={search} onChange={handleChange} />
        </div>
    );
}