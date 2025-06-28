import { Ng2StateDeclaration } from "@uirouter/angular";
import { VmrQueryBuild } from "./vmrQueryBuild.component";

export const vmrQueryBuildState : Ng2StateDeclaration = {
    name: 'app.suppliermanagement.viewmonthlyresults.vmrquerybuild',
    url: '/vmrquerybuild',
    component: VmrQueryBuild,
}