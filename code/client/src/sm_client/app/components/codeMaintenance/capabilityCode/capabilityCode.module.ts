import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";

import { CapabilityCodeQueryModule } from './capabilityCodeQuery/capabilityCodeQuery.module';
import { CapabilityCodeListModule } from './capabilityCodeList/capabilityCodeList.module';
import { CapabilityCodeFormViewModule } from './capabilityCodeFormView/capabilityCodeFormView.module';
import { CapabilityCode }  from './capabilityCode.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        CapabilityCodeQueryModule, CapabilityCodeListModule,
        CapabilityCodeFormViewModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule,
        CapabilityCode
    ],
})
class CapabilityCodeModule { }

export { CapabilityCodeModule };
