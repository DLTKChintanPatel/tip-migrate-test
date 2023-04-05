import { Ng2StateDeclaration } from "@uirouter/angular";
import { GtMasterRevisionHistoryComponent } from "./gtMasterRevisionHistory.component";

export const gtMasterRevisionHistoryState: Ng2StateDeclaration = {
    name: 'app.gtmaster.gtmasterrevisionhistory',
    url: '/gtmasterrevisionhistory',
    component: GtMasterRevisionHistoryComponent
}