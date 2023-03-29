import { Ng2StateDeclaration } from "@uirouter/angular";
import { BusinessUnitListComponent } from "./businessUnitList.component";

export const businessUnitListState : Ng2StateDeclaration = {
    name: 'app.accesscontrol.businessunitsetup.businessunitlist',
    url: '/businessunitlist',
    component: BusinessUnitListComponent,
    params: {
        accessType : null,  
    },
}