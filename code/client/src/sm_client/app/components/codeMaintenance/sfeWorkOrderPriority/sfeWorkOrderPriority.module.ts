import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { SfeWorkOrderPriorityQueryModule } from './sfeWorkOrderPriorityQuery/sfeWorkOrderPriorityQuery.module';
import { SfeWorkOrderPriorityListModule } from './sfeWorkOrderPriorityList/sfeWorkOrderPriorityList.module';
import { SfeWorkOrderPriorityFormViewModule } from './sfeWorkOrderPriorityFormView/sfeWorkOrderPriorityFormView.module';
import { SfeWorkOrderPriority }  from './sfeWorkOrderPriority.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { sfeWorkOrderPriorityState } from ...;
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        SfeWorkOrderPriorityQueryModule,SfeWorkOrderPriorityListModule,
    SfeWorkOrderPriorityFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ SfeWorkOrderPriority ],
  
})
class SfeWorkOrderPriorityModule { }

export { SfeWorkOrderPriorityModule };
