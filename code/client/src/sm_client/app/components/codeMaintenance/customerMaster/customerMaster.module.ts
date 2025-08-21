import {CommonModule} from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule } from "@angular/core";
import { RouterModule } from "@angular/router";
// MIGRATION: UI-Router import disabled during Angular Router migration
// 
import {CustomerMaster} from "./customerMaster.component";
// MIGRATION: UI-Router state disabled during Angular Router migration
// 
// MIGRATION: State import disabled
// import {CustomerMasterState} from [state file];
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
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        CustomerMasterQueryModule,
        CustomerMasterAddressModule,
        CustomerMasterListModule,
        CustomerMasterGeneralModule,
        CustomerMasterContactModule,
        CustomerMasterPartNumberModule,
        GenericCodeMaintenanceTabsModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceModule],
    declarations: [CustomerMaster],})
class CustomerMasterModule {
}

export {CustomerMasterModule};