import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { TraceElementStatusQueryModule } from './traceElementStatusQuery/traceElementStatusQuery.module';
import { TraceElementStatusListModule } from './traceElementStatusList/traceElementStatusList.module';
import { TraceElementStatusFormViewModule } from './traceElementStatusFormView/traceElementStatusFormView.module';
import { TraceElementStatus }  from './traceElementStatus.component';
import { traceElementStatusState } from './traceElementStatus.state';
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { WorkOrderFindFormModule } from "src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        traceElementStatusState
      ]
    }),
    TraceElementStatusQueryModule,
    TraceElementStatusListModule,
    TraceElementStatusFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule,
    WorkOrderFindFormModule
  ],
  declarations: [ TraceElementStatus ],
  entryComponents: []
})
class TraceElementStatusModule { }

export { TraceElementStatusModule };
