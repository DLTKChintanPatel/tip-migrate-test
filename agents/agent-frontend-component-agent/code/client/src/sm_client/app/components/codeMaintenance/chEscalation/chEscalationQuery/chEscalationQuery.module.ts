import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { chEscalationQueryState } from './chEscalationQuery.state';
import { ChEscalationQuery } from './chEscalationQuery.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceQueryModule } from "../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import { ComplaintFindFormModule } from "../../../common/findFormAngular/complaintFindForm/complaintFindForm.module";
import { TipDateFieldModule } from "../../../tipBasicComponents/tip-date-field/tip-date-field.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceQueryModule,
    ComplaintFindFormModule,
    GenericCodeMaintenanceQueryButtonRowModule,
    TipDateFieldModule,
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
