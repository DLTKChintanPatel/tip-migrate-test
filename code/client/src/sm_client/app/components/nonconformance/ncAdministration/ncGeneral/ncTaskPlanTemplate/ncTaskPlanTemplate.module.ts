import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { NcTaskPlanTemplate } from "./ncTaskPlanTemplate.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { ncTaskPlanTemplateState } from ...;
import { NcTaskPlanTemplateFormViewModule } from "./ncTaskPlanTemplateFormView/ncTaskPlanTemplateFormView.module";
import { NcTaskPlanTemplateListModule } from "./ncTaskPlanTemplateList/ncTaskPlanTemplateList.module";
import { NcTaskPlanTemplateQueryModule } from "./ncTaskPlanTemplateQuery/ncTaskPlanTemplateQuery.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        NcTaskPlanTemplateQueryModule,
    NcTaskPlanTemplateListModule,
    NcTaskPlanTemplateFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ NcTaskPlanTemplate ],
  
})
class NcTaskPlanTemplateModule { }

export { NcTaskPlanTemplateModule };
