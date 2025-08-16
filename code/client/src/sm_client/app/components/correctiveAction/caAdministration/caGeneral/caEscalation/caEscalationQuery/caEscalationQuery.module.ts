import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from '../../../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { caEscalationQueryState } from './caEscalationQuery.state';
import { CaEscalationQuery } from './caEscalationQuery.component';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { DxCheckBoxModule } from "devextreme-angular";
import { TipAttributeDirectivesModule } from "../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { GenericCodeMaintenanceQueryModule } from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import { NonconformanceFindFormModule } from "../../../../../common/findFormAngular/nonconformanceFindForm/nonconformanceFindForm.module";
import { TipDateFieldModule } from "../../../../../tipBasicComponents/tip-date-field/tip-date-field.module";
import { CorrectiveActionFindFormModule } from "../../../../../common/findFormAngular/correctiveActionFindForm/correctiveActionFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    DxCheckBoxModule,
    GenericCodeMaintenanceQueryModule,
    GenericCodeMaintenanceQueryButtonRowModule,
    NonconformanceFindFormModule,
    TipDateFieldModule,
    CorrectiveActionFindFormModule,
    UIRouterModule.forChild({
      states: [
        caEscalationQueryState
      ]
    }),
  ],
  declarations: [CaEscalationQuery]
})
class CaEscalationQueryModule { }

export { CaEscalationQueryModule };
