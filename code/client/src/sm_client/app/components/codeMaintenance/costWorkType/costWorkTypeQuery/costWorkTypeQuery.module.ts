import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { costWorkTypeQueryState } from './costWorkTypeQuery.state';
import { CostWorkTypeQuery } from './costWorkTypeQuery.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceQueryModule } from "../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceQueryModule,
    GenericCodeMaintenanceQueryButtonRowModule,
    UIRouterModule.forChild({
      states: [
        costWorkTypeQueryState
      ]
    }),
  ],
  declarations: [CostWorkTypeQuery]
})
class CostWorkTypeQueryModule { }

export { CostWorkTypeQueryModule };
