import { Ng2StateDeclaration } from "@uirouter/angular";
import { QueryBuild } from "./queryBuild.component";

export const queryBuildState : Ng2StateDeclaration = {
    name: 'app.suppliermanagement.angularpurchasingdetail.querybuild',
    url: '/querybuild',
    component: QueryBuild,
}