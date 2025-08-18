import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";

import { RiPriorityByPoLineNumberQueryModule } from './riPriorityByPoLineNumberQuery/riPriorityByPoLineNumberQuery.module';
import { RiPriorityByPoLineNumberListModule } from './riPriorityByPoLineNumberList/riPriorityByPoLineNumberList.module';
import { RiPriorityByPoLineNumberFormViewModule } from './riPriorityByPoLineNumberFormView/riPriorityByPoLineNumberFormView.module';
import { RiPriorityByPoLineNumber }  from './riPriorityByPoLineNumber.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { riPriorityByPoLineNumberState } from ...;
import { GenericCodeMaintenanceModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule    RiPriorityByPoLineNumberQueryModule,
    RiPriorityByPoLineNumberListModule,
    RiPriorityByPoLineNumberFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ RiPriorityByPoLineNumber ],
  
})
class RiPriorityByPoLineNumberModule { }

export { RiPriorityByPoLineNumberModule };
