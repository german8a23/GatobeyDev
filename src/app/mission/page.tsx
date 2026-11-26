import React from "react";

import { Metadata } from "next";
import MissionPage from "./missionPage";

export const metadata: Metadata = {
    title: 'Gatobay Dev - Mission',
}

export default function Page() {
    return <MissionPage/>
}