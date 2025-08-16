import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from '../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { dmTaskPlanTemplateQueryState } from './dmTaskPlanTemplateQuery.state';
import { DmTaskPlanTemplateQuery } from './dmTaskPlanTemplateQuery.component';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { TipAttributeDirectivesModule } from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { GenericCodeMaintenanceQueryModule } from "../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import { DxCheckBoxModule } from "devextreme-angular";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceQueryModule,
    GenericCodeMaintenanceQueryButtonRowModule,
    DxCheckBoxModule,
    UIRouterModule.forChild({
      states: [
        dmTaskPlanTemplateQueryState
      ]
    }),
  ],
  declarations: [DmTaskPlanTemplateQuery]
})
class DmTaskPlanTemplateQueryModule { }

export { DmTaskPlanTemplateQueryModule };
