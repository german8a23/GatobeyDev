import React from "react";

import { Metadata } from "next";
import Home from "./home";

export const metadata: Metadata = {
    title: 'Gatobey Dev - Websites & Digital Solutions for Small Businesses',
}

export default function Page() {
    return <Home/>
}