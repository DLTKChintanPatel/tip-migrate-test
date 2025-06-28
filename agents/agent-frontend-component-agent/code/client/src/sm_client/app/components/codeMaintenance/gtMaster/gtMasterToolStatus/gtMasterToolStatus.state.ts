import { Ng2StateDeclaration } from "@uirouter/angular";
import { GtMasterToolStatusComponent } from "./gtMasterToolStatus.component";

export const gtMasterToolStatusState: Ng2StateDeclaration = {
    name: 'app.gtmaster.gtmastertoolstatus',
    url: '/gtmastertoolstatus',
    component: GtMasterToolStatusComponent,
}