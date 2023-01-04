import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { FailureModeQueryModule } from './failureModeQuery/failureModeQuery.module';
import { FailureModeListModule } from './failureModeList/failureModeList.module';
import { FailureModeFormViewModule } from './failureModeFormView/failureModeFormView.module';
import { FailureMode }  from './failureMode.component';
import { failureModeState } from './failureMode.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        failureModeState
      ]
    }),
    FailureModeQueryModule,
    FailureModeListModule,
    FailureModeFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ FailureMode ],
  entryComponents: []
})
class FailureModeModule { }

export { FailureModeModule };
