import { Ng2StateDeclaration } from "@uirouter/angular";
import { DmRelease } from "./dmRelease.component";

export const dmReleaseState: Ng2StateDeclaration = {
    name: "app.documentmanagement.dmprocess.dmrelease",
    url: "/dmrelease",
    component: DmRelease,
};