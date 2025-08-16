import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { TraceElementStatusQueryModule } from './traceElementStatusQuery/traceElementStatusQuery.module';
import { TraceElementStatusListModule } from './traceElementStatusList/traceElementStatusList.module';
import { TraceElementStatusFormViewModule } from './traceElementStatusFormView/traceElementStatusFormView.module';
import { TraceElementStatus }  from './traceElementStatus.component';
import { traceElementStatusState } from './traceElementStatus.state';
import { GenericCodeMaintenanceModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { WorkOrderFindFormModule } from "../../../common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
@NgModule({
  imports: [
    CommonModule,
    TraceElementStatusQueryModule,
    TraceElementStatusListModule,
    TraceElementStatusFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule,
    WorkOrderFindFormModule,
    UIRouterModule.forChild({
      states: [
        traceElementStatusState
      ]
    }),
  ],
  declarations: [ TraceElementStatus ],
  
})
class TraceElementStatusModule { }

export { TraceElementStatusModule };
