import { Ng2StateDeclaration } from "@uirouter/angular";
import { GtProcessCaliResultsComponent } from "./gtProcessCaliResults.component";

export const gtProcessCaliResultsState: Ng2StateDeclaration = {
    name: 'app.gtprocess.gtprocesscaliresults',
    url: '/gtprocesscaliresults',
    component: GtProcessCaliResultsComponent,
    params:   {
        "ncStatus": null,
        "ncNumber": null,
        "ncsn":     null
    },
}