import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { CaTaskPlanTemplate } from "./caTaskPlanTemplate.component";
import { caTaskPlanTemplateState } from "./caTaskPlanTemplate.state";
import { CaTaskPlanTemplateFormViewModule } from "./caTaskPlanTemplateFormView/caTaskPlanTemplateFormView.module";
import { CaTaskPlanTemplateListModule } from "./caTaskPlanTemplateList/caTaskPlanTemplateList.module";
import { CaTaskPlanTemplateQueryModule } from "./caTaskPlanTemplateQuery/caTaskPlanTemplateQuery.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        caTaskPlanTemplateState
      ]
    }),
    CaTaskPlanTemplateQueryModule,
    CaTaskPlanTemplateListModule,
    CaTaskPlanTemplateFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ CaTaskPlanTemplate ],
  entryComponents: []
})
class CaTaskPlanTemplateModule { }

export { CaTaskPlanTemplateModule };
