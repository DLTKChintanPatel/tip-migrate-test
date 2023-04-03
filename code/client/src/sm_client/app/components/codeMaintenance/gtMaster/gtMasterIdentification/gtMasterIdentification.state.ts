import { Ng2StateDeclaration } from "@uirouter/angular";
import { GtMasterIdentificationComponent } from "./gtMasterIdentification.component";

export const gtMasterIdentificationState: Ng2StateDeclaration = {
    name: 'app.gtmaster.gtmasteridentification',
    url: '/gtmasteridentification',
    component: GtMasterIdentificationComponent,
    params:   {
        "creationInitiated": false
    }
}