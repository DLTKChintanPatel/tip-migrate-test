import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { SfeWorkOrderPriorityQueryModule } from './sfeWorkOrderPriorityQuery/sfeWorkOrderPriorityQuery.module';
import { SfeWorkOrderPriorityListModule } from './sfeWorkOrderPriorityList/sfeWorkOrderPriorityList.module';
import { SfeWorkOrderPriorityFormViewModule } from './sfeWorkOrderPriorityFormView/sfeWorkOrderPriorityFormView.module';
import { SfeWorkOrderPriority }  from './sfeWorkOrderPriority.component';
import { sfeWorkOrderPriorityState } from './sfeWorkOrderPriority.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        sfeWorkOrderPriorityState
      ]
    }),
    SfeWorkOrderPriorityQueryModule,
    SfeWorkOrderPriorityListModule,
    SfeWorkOrderPriorityFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ SfeWorkOrderPriority ],
  entryComponents: []
})
class SfeWorkOrderPriorityModule { }

export { SfeWorkOrderPriorityModule };
