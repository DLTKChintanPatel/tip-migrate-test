import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { TempEmptyCodeMaintenanceQueryModule } from './tempEmptyCodeMaintenanceQuery/tempEmptyCodeMaintenanceQuery.module';
import { TempEmptyCodeMaintenanceListModule } from './tempEmptyCodeMaintenanceList/tempEmptyCodeMaintenanceList.module';
import { TempEmptyCodeMaintenanceFormViewModule } from './tempEmptyCodeMaintenanceFormView/tempEmptyCodeMaintenanceFormView.module';
import { TempEmptyCodeMaintenance }  from './tempEmptyCodeMaintenance.component';
import { tempEmptyCodeMaintenanceState } from './tempEmptyCodeMaintenance.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        tempEmptyCodeMaintenanceState
      ]
    }),
    TempEmptyCodeMaintenanceQueryModule,
    TempEmptyCodeMaintenanceListModule,
    TempEmptyCodeMaintenanceFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ TempEmptyCodeMaintenance ],
  entryComponents: []
})
class TempEmptyCodeMaintenanceModule { }

export { TempEmptyCodeMaintenanceModule };
