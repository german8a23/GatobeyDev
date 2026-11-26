import React from "react";

import { Metadata } from "next";
import AboutPage from "./aboutPage";

export const metadata: Metadata = {
    title: 'Gatobay Dev - About',
}

export default function Page() {
    return <AboutPage/>
}