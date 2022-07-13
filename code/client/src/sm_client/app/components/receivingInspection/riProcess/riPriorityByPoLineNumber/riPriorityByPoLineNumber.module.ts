import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { RiPriorityByPoLineNumberQueryModule } from './riPriorityByPoLineNumberQuery/riPriorityByPoLineNumberQuery.module';
import { RiPriorityByPoLineNumberListModule } from './riPriorityByPoLineNumberList/riPriorityByPoLineNumberList.module';
import { RiPriorityByPoLineNumberFormViewModule } from './riPriorityByPoLineNumberFormView/riPriorityByPoLineNumberFormView.module';
import { RiPriorityByPoLineNumber }  from './riPriorityByPoLineNumber.component';
import { riPriorityByPoLineNumberState } from './riPriorityByPoLineNumber.state';
import { GenericCodeMaintenanceModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        riPriorityByPoLineNumberState
      ]
    }),
    RiPriorityByPoLineNumberQueryModule,
    RiPriorityByPoLineNumberListModule,
    RiPriorityByPoLineNumberFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ RiPriorityByPoLineNumber ],
  entryComponents: []
})
class RiPriorityByPoLineNumberModule { }

export { RiPriorityByPoLineNumberModule };
