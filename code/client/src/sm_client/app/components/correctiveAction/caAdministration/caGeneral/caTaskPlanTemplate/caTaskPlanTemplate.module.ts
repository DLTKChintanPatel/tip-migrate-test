import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { CaTaskPlanTemplate } from "./caTaskPlanTemplate.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { CaTaskPlanTemplateFormViewModule } from "./caTaskPlanTemplateFormView/caTaskPlanTemplateFormView.module";
import { CaTaskPlanTemplateListModule } from "./caTaskPlanTemplateList/caTaskPlanTemplateList.module";
// TODO: Fix missing module - CaTaskPlanTemplateQueryModule not exported from component
// import { CaTaskPlanTemplateQueryModule } from './caTaskPlanTemplate.component';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        // CaTaskPlanTemplateQueryModule, // TODO: Fix missing module
        CaTaskPlanTemplateListModule,
        CaTaskPlanTemplateFormViewModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule,
        CaTaskPlanTemplate
    ],
})
class CaTaskPlanTemplateModule { }

export { CaTaskPlanTemplateModule };
