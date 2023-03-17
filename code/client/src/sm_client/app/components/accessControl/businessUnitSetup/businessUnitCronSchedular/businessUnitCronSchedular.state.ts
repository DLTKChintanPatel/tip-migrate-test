import { Ng2StateDeclaration } from "@uirouter/angular";
import { BusinessUnitCronSchedularComponent } from "./businessUnitCronSchedular.component";

export const businessUnitCronSchedularState : Ng2StateDeclaration = {
    name: 'app.accesscontrol.businessunitsetup.businessunitcronscheduler',
    url: '/businessunitcronscheduler',
    component: BusinessUnitCronSchedularComponent,

}