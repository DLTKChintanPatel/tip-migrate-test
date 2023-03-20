import { Ng2StateDeclaration } from "@uirouter/angular";
import { BusinessUnitPoDetailComponent } from "./businessUnitPoDetail.component";

export const businessUnitPoDetailState : Ng2StateDeclaration = {
    name: 'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitpodetail',
    url: '/businessunitpodetail',
    component: BusinessUnitPoDetailComponent,
    abstract: true
}