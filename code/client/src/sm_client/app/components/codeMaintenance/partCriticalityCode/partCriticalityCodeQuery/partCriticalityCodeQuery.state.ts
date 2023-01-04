import { Ng2StateDeclaration } from "@uirouter/angular";
import { PartCriticalityCodeQuery } from "./partCriticalityCodeQuery.component";

export const partCriticalityCodeQueryState: Ng2StateDeclaration = {
    name:"app.codemaintenance.partcriticalitycode.partcriticalitycodequery",
    url: "/partcriticalitycodequery",
    component: PartCriticalityCodeQuery,
}