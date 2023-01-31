import { Ng2StateDeclaration } from "@uirouter/angular";
import { GageRRQuery } from "./gageRRQuery.component";

export const gageRRQueryState : Ng2StateDeclaration = {
    name: 'app.gagerr.gagerrquery',
    url: '/gagerrquery',
    component: GageRRQuery,
}