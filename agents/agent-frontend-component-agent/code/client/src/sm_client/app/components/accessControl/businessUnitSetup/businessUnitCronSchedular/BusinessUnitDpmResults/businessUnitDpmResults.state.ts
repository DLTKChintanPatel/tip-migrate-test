import { Ng2StateDeclaration } from "@uirouter/angular";
import { BusinessUnitDpmResultsComponent } from "./businessUnitDpmResults.component";

export const businessUnitDpmResultsState : Ng2StateDeclaration = {
    name: 'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitdpmresults',
    url: '/businessunitdpmresults',
    component: BusinessUnitDpmResultsComponent,
    abstract: true
}