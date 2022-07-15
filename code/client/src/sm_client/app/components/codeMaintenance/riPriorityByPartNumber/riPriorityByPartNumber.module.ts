import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { RiPriorityByPartNumberQueryModule } from './riPriorityByPartNumberQuery/riPriorityByPartNumberQuery.module';
import { RiPriorityByPartNumberListModule } from './riPriorityByPartNumberList/riPriorityByPartNumberList.module';
import { RiPriorityByPartNumberFormViewModule } from './riPriorityByPartNumberFormView/riPriorityByPartNumberFormView.module';
import { RiPriorityByPartNumber }  from './riPriorityByPartNumber.component';
import { riPriorityByPartNumberState } from './riPriorityByPartNumber.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        riPriorityByPartNumberState
      ]
    }),
    RiPriorityByPartNumberQueryModule,
    RiPriorityByPartNumberListModule,
    RiPriorityByPartNumberFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ RiPriorityByPartNumber ],
  entryComponents: []
})
class RiPriorityByPartNumberModule { }

export { RiPriorityByPartNumberModule };
