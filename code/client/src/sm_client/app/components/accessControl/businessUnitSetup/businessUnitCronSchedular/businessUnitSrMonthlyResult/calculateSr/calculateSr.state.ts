import { Ng2StateDeclaration } from "@uirouter/angular";
import { CalculateSrComponent } from "./calculateSr.component";

export const calculateSrState : Ng2StateDeclaration = {
    name: 'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitsrmonthlyresult.calculatesr',
    url: '/calculatesr',
    component: CalculateSrComponent,
}

