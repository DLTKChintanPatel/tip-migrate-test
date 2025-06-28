import { Ng2StateDeclaration } from "@uirouter/angular";
import { BusinessUnitLetterDistributionComponent } from "./businessUnitLetterDistribution.component";

export const businessUnitLetterDistributionState : Ng2StateDeclaration = {
    name: 'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitletterdistribution',
    url: '/businessunitletterdistribution',
    component: BusinessUnitLetterDistributionComponent,
    abstract: true
}