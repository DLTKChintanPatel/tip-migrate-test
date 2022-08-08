import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { GenericCodeMaintenanceModule } from "../genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { DmTaskPlanTemplate } from "./dmTaskPlanTemplate.component";
import { dmTaskPlanTemplateState } from "./dmTaskPlanTemplate.state";
import { DmTaskPlanTemplateFormViewModule } from "./dmTaskPlanTemplateFormView/dmTaskPlanTemplateFormView.module";
import { DmTaskPlanTemplateListModule } from "./dmTaskPlanTemplateList/dmTaskPlanTemplateList.module";
import { DmTaskPlanTemplateQueryModule } from "./dmTaskPlanTemplateQuery/dmTaskPlanTemplateQuery.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        dmTaskPlanTemplateState
      ]
    }),
    DmTaskPlanTemplateQueryModule,
    DmTaskPlanTemplateListModule,
    DmTaskPlanTemplateFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ DmTaskPlanTemplate ],
  entryComponents: []
})
class DmTaskPlanTemplateModule { }

export { DmTaskPlanTemplateModule };
