import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { riMaintainLocByInspectionListState } from './riMaintainLocByInspectionList.state';
import { RiMaintainLocByInspectionList } from './riMaintainLocByInspectionList.component';
import { GenericCodeMaintenanceListModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        riMaintainLocByInspectionListState
      ]
    }),
  ],
  declarations: [RiMaintainLocByInspectionList]
})
class RiMaintainLocByInspectionListModule { }

export { RiMaintainLocByInspectionListModule };
