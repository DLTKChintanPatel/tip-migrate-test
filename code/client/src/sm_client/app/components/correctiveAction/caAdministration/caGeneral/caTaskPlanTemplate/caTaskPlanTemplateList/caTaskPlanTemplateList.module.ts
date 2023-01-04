import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { caTaskPlanTemplateListState } from './caTaskPlanTemplateList.state';
import { CaTaskPlanTemplateList } from './caTaskPlanTemplateList.component';
import { GenericCodeMaintenanceListModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        caTaskPlanTemplateListState
      ]
    }),
  ],
  declarations: [CaTaskPlanTemplateList]
})
class CaTaskPlanTemplateListModule { }

export { CaTaskPlanTemplateListModule };
