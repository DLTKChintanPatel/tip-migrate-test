import { Ng2StateDeclaration } from "@uirouter/angular";
import { MotdQuery } from "./motdQuery.component";

export const motdQueryState : Ng2StateDeclaration = {
    name: 'app.motd.motdquery',
    url: '/motdquery',
    component: MotdQuery,
}