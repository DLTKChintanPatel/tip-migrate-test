import { Ng2StateDeclaration } from "@uirouter/angular";
import { GageRRList } from "./gageRRList.component";

export const gageRRListState : Ng2StateDeclaration = {
    name: 'app.gagerr.gagerrlist',
    url: '/gagerrlist',
    component: GageRRList,
}