import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { GenericCodeMaintenanceModule } from "../genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { DmTaskPlanTemplate } from "./dmTaskPlanTemplate.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { dmTaskPlanTemplateState } from ...;
import { DmTaskPlanTemplateFormViewModule } from "./dmTaskPlanTemplateFormView/dmTaskPlanTemplateFormView.module";
import { DmTaskPlanTemplateListModule } from "./dmTaskPlanTemplateList/dmTaskPlanTemplateList.module";
import { DmTaskPlanTemplateQueryModule } from "./dmTaskPlanTemplateQuery/dmTaskPlanTemplateQuery.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule    DmTaskPlanTemplateQueryModule,
    DmTaskPlanTemplateListModule,
    DmTaskPlanTemplateFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ DmTaskPlanTemplate ],
  
})
class DmTaskPlanTemplateModule { }

export { DmTaskPlanTemplateModule };
