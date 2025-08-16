import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { ncTaskPlanTemplateListState } from './ncTaskPlanTemplateList.state';
import { NcTaskPlanTemplateList } from './ncTaskPlanTemplateList.component';
import { GenericCodeMaintenanceListModule } from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        ncTaskPlanTemplateListState
      ]
    }),
  ],
  declarations: [NcTaskPlanTemplateList]
})
class NcTaskPlanTemplateListModule { }

export { NcTaskPlanTemplateListModule };
