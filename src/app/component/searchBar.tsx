"use client";
import React from "react";
import "./searchBar.css"

interface searchItem{
    search: string,
    setSearch : React.Dispatch<React.SetStateAction<string>>;
}

export default function SearchBar({search, setSearch}: searchItem){
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>{setSearch(e.target.value)}

    return(
        <div>
            <input type="search" placeholder="Search..." value={search} onChange={handleChange} />
        </div>
    );
}