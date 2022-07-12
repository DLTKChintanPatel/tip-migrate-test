import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { SfeWorkOrderPriority1QueryModule } from './sfeWorkOrderPriority1Query/sfeWorkOrderPriority1Query.module';
import { SfeWorkOrderPriority1ListModule } from './sfeWorkOrderPriority1List/sfeWorkOrderPriority1List.module';
import { SfeWorkOrderPriority1FormViewModule } from './sfeWorkOrderPriority1FormView/sfeWorkOrderPriority1FormView.module';
import { SfeWorkOrderPriority1 }  from './sfeWorkOrderPriority1.component';
import { sfeWorkOrderPriority1State } from './sfeWorkOrderPriority1.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        sfeWorkOrderPriority1State
      ]
    }),
    SfeWorkOrderPriority1QueryModule,
    SfeWorkOrderPriority1ListModule,
    SfeWorkOrderPriority1FormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ SfeWorkOrderPriority1 ],
  entryComponents: []
})
class SfeWorkOrderPriority1Module { }

export { SfeWorkOrderPriority1Module };
