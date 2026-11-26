import React from "react";

import { Metadata } from "next";
import ContactPage from "./contactPage";

export const metadata: Metadata = {
    title: 'Gatobay Dev - Contact',
}

export default function Page() {
    return <ContactPage/>
}