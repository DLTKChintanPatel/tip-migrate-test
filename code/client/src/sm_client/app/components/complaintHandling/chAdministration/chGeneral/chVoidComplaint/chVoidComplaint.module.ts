import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { ChVoidComplaintQueryModule } from './chVoidComplaintQuery/chVoidComplaintQuery.module';
import { ChVoidComplaintListModule } from './chVoidComplaintList/chVoidComplaintList.module';
import { ChVoidComplaintFormViewModule } from './chVoidComplaintFormView/chVoidComplaintFormView.module';
import { ChVoidComplaint }  from './chVoidComplaint.component';
import { chVoidComplaintState } from './chVoidComplaint.state';
import { GenericCodeMaintenanceModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        chVoidComplaintState
      ]
    }),
    ChVoidComplaintQueryModule,
    ChVoidComplaintListModule,
    ChVoidComplaintFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ ChVoidComplaint ],
  entryComponents: []
})
class ChVoidComplaintModule { }

export { ChVoidComplaintModule };
