import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { ViewAllocationsListModule } from './viewAllocationsList/viewAllocationsList.module';
import { ViewAllocations }  from './viewAllocations.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { viewAllocationsState } from ...;
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        ViewAllocationsListModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule,
  ],
  declarations: [ ViewAllocations ],
  
})
class ViewAllocationsModule { }

export { ViewAllocationsModule };
