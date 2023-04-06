import { Ng2StateDeclaration } from "@uirouter/angular";
import { GtMasterGridViewComponent } from "./gtMasterGridview.component";

export const gtMasterGridViewState: Ng2StateDeclaration = {
    name: 'app.gtmaster.gtmastergridview',
    url: '/gtmastergridview',
    component: GtMasterGridViewComponent,
    params: {
        "refreshData": null,
    }
}