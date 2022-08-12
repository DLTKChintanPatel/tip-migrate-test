import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { NcTaskPlanTemplate } from "./ncTaskPlanTemplate.component";
import { ncTaskPlanTemplateState } from "./ncTaskPlanTemplate.state";
import { NcTaskPlanTemplateFormViewModule } from "./ncTaskPlanTemplateFormView/ncTaskPlanTemplateFormView.module";
import { NcTaskPlanTemplateListModule } from "./ncTaskPlanTemplateList/ncTaskPlanTemplateList.module";
import { NcTaskPlanTemplateQueryModule } from "./ncTaskPlanTemplateQuery/ncTaskPlanTemplateQuery.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        ncTaskPlanTemplateState
      ]
    }),
    NcTaskPlanTemplateQueryModule,
    NcTaskPlanTemplateListModule,
    NcTaskPlanTemplateFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ NcTaskPlanTemplate ],
  entryComponents: []
})
class NcTaskPlanTemplateModule { }

export { NcTaskPlanTemplateModule };
