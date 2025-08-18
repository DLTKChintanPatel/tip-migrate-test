import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { LocationCodeQueryModule } from './locationCodeQuery/locationCodeQuery.module';
import { LocationCodeListModule } from './locationCodeList/locationCodeList.module';
import { LocationCodeFormViewModule } from './locationCodeFormView/locationCodeFormView.module';
import { LocationCode }  from './locationCode.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { locationCodeState } from ...;
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { LocationCodeBinLocationModule } from "./locationCodeBinLocation/locationCodeBinLocation.module";
@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        LocationCodeQueryModule,LocationCodeListModule,
    LocationCodeFormViewModule,
    LocationCodeBinLocationModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ LocationCode ],
  
})
class LocationCodeModule { }

export { LocationCodeModule };
