import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { CaTaskPlanTemplate } from "./caTaskPlanTemplate.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { caTaskPlanTemplateState } from ...;
import { CaTaskPlanTemplateFormViewModule } from "./caTaskPlanTemplateFormView/caTaskPlanTemplateFormView.module";
import { CaTaskPlanTemplateListModule } from "./caTaskPlanTemplateList/caTaskPlanTemplateList.module";
import { CaTaskPlanTemplateQueryModule } from "./caTaskPlanTemplateQuery/caTaskPlanTemplateQuery.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule    CaTaskPlanTemplateQueryModule,
    CaTaskPlanTemplateListModule,
    CaTaskPlanTemplateFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ CaTaskPlanTemplate ],
  
})
class CaTaskPlanTemplateModule { }

export { CaTaskPlanTemplateModule };
