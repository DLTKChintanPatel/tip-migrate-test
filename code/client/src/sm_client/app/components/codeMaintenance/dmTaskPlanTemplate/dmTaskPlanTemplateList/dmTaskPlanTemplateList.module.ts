import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { dmTaskPlanTemplateListState } from './dmTaskPlanTemplateList.state';
import { DmTaskPlanTemplateList } from './dmTaskPlanTemplateList.component';
import { GenericCodeMaintenanceListModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        dmTaskPlanTemplateListState
      ]
    }),
  ],
  declarations: [DmTaskPlanTemplateList]
})
class DmTaskPlanTemplateListModule { }

export { DmTaskPlanTemplateListModule };
