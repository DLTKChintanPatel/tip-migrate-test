import { Ng2StateDeclaration } from "@uirouter/angular";
import { GageRRAngular } from "./gageRRAngular.component";

export const gageRRAngularState : Ng2StateDeclaration = {
    name: 'app.gagerrangular',
    url: '/gagerrangular',
    component: GageRRAngular,
    abstract: true
}