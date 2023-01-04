import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { EnvironmentQueryModule } from './environmentQuery/environmentQuery.module';
import { EnvironmentListModule } from './environmentList/environmentList.module';
import { EnvironmentFormViewModule } from './environmentFormView/environmentFormView.module';
import { Environment }  from './environment.component';
import { environmentState } from './environment.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        environmentState
      ]
    }),
    EnvironmentQueryModule,
    EnvironmentListModule,
    EnvironmentFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ Environment ],
  entryComponents: []
})
class EnvironmentModule { }

export { EnvironmentModule };
