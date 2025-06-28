import { Ng2StateDeclaration } from "@uirouter/angular";
import { GageRR } from "./gageRR.component";

export const gageRRState : Ng2StateDeclaration = {
    name: 'app.gagerr',
    url: '/gagerr',
    component: GageRR,
    abstract: true
}