import { Ng2StateDeclaration } from "@uirouter/angular";
import { BusinessUnitLaborDataSyncComponent } from "./businessUnitLaborDataSync.component";

export const businessUnitLaborDataSyncState : Ng2StateDeclaration = {
    name: 'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitlabordatasync',
    url: '/businessunitlabordatasync',
    component: BusinessUnitLaborDataSyncComponent,
    abstract: true
    
}