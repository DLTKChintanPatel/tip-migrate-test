import { Ng2StateDeclaration } from "@uirouter/angular";
import { GageRRAppraiser } from "./gageRRAppraiser.component";

export const gageRRAppraiserState : Ng2StateDeclaration = {
    name: 'app.gagerr.gagerranalysis.gagerrappraiser',
    url: '/gagerrappraiser',
    component: GageRRAppraiser,
}