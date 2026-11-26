import React from "react";

import { Metadata } from "next";
import ServicesPage from "./servicesPage";

export const metadata: Metadata = {
    title: 'Gatobay Dev - Services',
}

export default function Page() {
    return <ServicesPage/>
}