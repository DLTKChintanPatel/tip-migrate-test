import {CommonModule} from "@angular/common";
import {NgModule} from "@angular/core";
import { RouterModule } from "@angular/router";
// MIGRATION: UI-Router import disabled during Angular Router migration
// import {UIRouterModule} from "@uirouter/angular";

import {CustomerMaster} from "./customerMaster.component";
// MIGRATION: UI-Router state disabled during Angular Router migration
// import {CustomerMasterState} from "./customerMaster.state";
import {CustomerMasterQueryModule} from "./customerMasterQuery/customerMasterQuery.module";
import {CustomerMasterAddressModule} from "./customerMasterAddress/customerMasterAddress.module";
import {CustomerMasterListModule} from "./customerMasterList/customerMasterList.module";
import {CustomerMasterGeneralModule} from "./customerMasterGeneral/customerMasterGeneral.module";
import {CustomerMasterContactModule} from "./customerMasterContact/customerMasterContact.module";
import {CustomerMasterPartNumberModule} from "./customerMasterPartNumber/customerMasterPartNumber.module";
import {GenericCodeMaintenanceTabsModule} from "../genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import {GenericCodeMaintenanceHeaderButtonRowModule} from "../genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import {GenericCodeMaintenanceModule} from "../genericCodeMaintenance/genericCodeMaintenance.module";

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        CustomerMasterQueryModule,
        CustomerMasterAddressModule,
        CustomerMasterListModule,
        CustomerMasterGeneralModule,
        CustomerMasterContactModule,
        CustomerMasterPartNumberModule,
        GenericCodeMaintenanceTabsModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceModule,
    ],
    declarations: [CustomerMaster],
    
})
class CustomerMasterModule {
}

export {CustomerMasterModule};