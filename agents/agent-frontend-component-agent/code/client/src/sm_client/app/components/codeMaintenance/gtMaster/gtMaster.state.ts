import { Ng2StateDeclaration } from "@uirouter/angular";
import { GtMasterComponent } from "./gtMaster.component";

export const gtMasterState: Ng2StateDeclaration = {
    name: 'app.gtmaster',
    url: '/gtmaster',
    component: GtMasterComponent,
    params: {
        "accessType": null,
    },
    abstract: true
}