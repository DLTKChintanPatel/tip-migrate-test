import { Ng2StateDeclaration } from "@uirouter/angular";
import { Motd } from "./motd.component";

export const motdState : Ng2StateDeclaration = {
    name: 'app.motd',
    url: '/motd',
    component: Motd,
    abstract: true
}