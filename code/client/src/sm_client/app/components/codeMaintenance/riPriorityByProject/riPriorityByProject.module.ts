import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { RiPriorityByProjectQueryModule } from './riPriorityByProjectQuery/riPriorityByProjectQuery.module';
import { RiPriorityByProjectListModule } from './riPriorityByProjectList/riPriorityByProjectList.module';
import { RiPriorityByProjectFormViewModule } from './riPriorityByProjectFormView/riPriorityByProjectFormView.module';
import { RiPriorityByProject }  from './riPriorityByProject.component';
import { riPriorityByProjectState } from './riPriorityByProject.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        riPriorityByProjectState
      ]
    }),
    RiPriorityByProjectQueryModule,
    RiPriorityByProjectListModule,
    RiPriorityByProjectFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ RiPriorityByProject ],
  entryComponents: []
})
class RiPriorityByProjectModule { }

export { RiPriorityByProjectModule };
