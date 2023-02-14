import {CommonModule} from "@angular/common";
import {NgModule} from "@angular/core";
import {UIRouterModule} from "@uirouter/angular";

import {CustomerMaster} from "./customerMaster.component";
import {CustomerMasterState} from "./customerMaster.state";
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
        UIRouterModule.forChild({
            states: [
                CustomerMasterState
            ]
        }),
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
    entryComponents: [],
})
class CustomerMasterModule {
}

export {CustomerMasterModule};