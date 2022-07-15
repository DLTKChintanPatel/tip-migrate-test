import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { chEscalationQueryState } from './chEscalationQuery.state';
import { ChEscalationQuery } from './chEscalationQuery.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceQueryModule } from "../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import { ComplaintFindFormModule } from "../../../common/findFormAngular/complaintFindForm/complaintFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceQueryModule,
    ComplaintFindFormModule,
    GenericCodeMaintenanceQueryButtonRowModule,
    UIRouterModule.forChild({
      states: [
        chEscalationQueryState
      ]
    }),
  ],
  declarations: [ChEscalationQuery]
})
class ChEscalationQueryModule { }

export { ChEscalationQueryModule };
