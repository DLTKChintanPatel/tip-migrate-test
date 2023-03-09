import { Ng2StateDeclaration } from "@uirouter/angular";
import { BusinessUnitRiRoutingsComponent } from "./businessUnitRiRoutings.component";

export const businessUnitRiRoutingsState : Ng2StateDeclaration = {
    name: 'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitriroutings',
    url: '/businessunitriroutings',
    component: BusinessUnitRiRoutingsComponent,
    abstract: true
}