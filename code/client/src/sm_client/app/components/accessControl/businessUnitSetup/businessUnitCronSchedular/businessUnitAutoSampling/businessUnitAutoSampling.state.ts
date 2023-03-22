import { Ng2StateDeclaration } from "@uirouter/angular";
import { BusinessUnitAutoSamplingComponent } from "./businessUnitAutoSampling.component";

export const businessUnitAutoSamplingState : Ng2StateDeclaration = {
    name: 'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitautosampling',
    url: '/businessunitautosampling',
    component: BusinessUnitAutoSamplingComponent,
    abstract: true
}