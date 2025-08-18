import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { CapabilityCodeQueryModule } from './capabilityCodeQuery/capabilityCodeQuery.module';
import { CapabilityCodeListModule } from './capabilityCodeList/capabilityCodeList.module';
import { CapabilityCodeFormViewModule } from './capabilityCodeFormView/capabilityCodeFormView.module';
import { CapabilityCode }  from './capabilityCode.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { capabilityCodeState } from ...;
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        CapabilityCodeQueryModule,CapabilityCodeListModule,
    CapabilityCodeFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ CapabilityCode ],
  
})
class CapabilityCodeModule { }

export { CapabilityCodeModule };
