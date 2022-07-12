import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { RepairQueryModule } from './repairQuery/repairQuery.module';
import { RepairListModule } from './repairList/repairList.module';
import { RepairFormViewModule } from './repairFormView/repairFormView.module';
import { Repair }  from './repair.component';
import { repairState } from './repair.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        repairState
      ]
    }),
    RepairQueryModule,
    RepairListModule,
    RepairFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ Repair ],
  entryComponents: []
})
class RepairModule { }

export { RepairModule };
