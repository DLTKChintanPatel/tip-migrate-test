import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { ChangePriorityQueryModule } from './changePriorityQuery/changePriorityQuery.module';
import { ChangePriorityListModule } from './changePriorityList/changePriorityList.module';
import { ChangePriorityFormViewModule } from './changePriorityFormView/changePriorityFormView.module';
import { ChangePriority }  from './changePriority.component';
import { changePriorityState } from './changePriority.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        changePriorityState
      ]
    }),
    ChangePriorityQueryModule,
    ChangePriorityListModule,
    ChangePriorityFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ ChangePriority ],
  entryComponents: []
})
class ChangePriorityModule { }

export { ChangePriorityModule };
