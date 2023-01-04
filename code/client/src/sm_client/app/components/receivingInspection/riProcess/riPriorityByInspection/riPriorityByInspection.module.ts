import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { RiPriorityByInspectionQueryModule } from './riPriorityByInspectionQuery/riPriorityByInspectionQuery.module';
import { RiPriorityByInspectionListModule } from './riPriorityByInspectionList/riPriorityByInspectionList.module';
import { RiPriorityByInspectionFormViewModule } from './riPriorityByInspectionFormView/riPriorityByInspectionFormView.module';
import { RiPriorityByInspection }  from './riPriorityByInspection.component';
import { riPriorityByInspectionState } from './riPriorityByInspection.state';
import { GenericCodeMaintenanceModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        riPriorityByInspectionState
      ]
    }),
    RiPriorityByInspectionQueryModule,
    RiPriorityByInspectionListModule,
    RiPriorityByInspectionFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ RiPriorityByInspection ],
  entryComponents: []
})
class RiPriorityByInspectionModule { }

export { RiPriorityByInspectionModule };
