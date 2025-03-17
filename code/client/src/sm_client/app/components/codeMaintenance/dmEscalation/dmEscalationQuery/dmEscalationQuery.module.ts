import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { dmEscalationQueryState } from './dmEscalationQuery.state';
import { DmEscalationQuery } from './dmEscalationQuery.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceQueryModule } from "../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import { DmNumberFindFormModule } from "../../../common/findFormAngular/dmNumberFindForm/dmNumberFindForm.module";
import { DmTypeFindFormModule } from "../../../common/findFormAngular/dmTypeFindForm/dmTypeFindForm.module";
import { TipDateFieldModule } from "../../../tipBasicComponents/tip-date-field/tip-date-field.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceQueryModule,
    DmNumberFindFormModule,
    DmTypeFindFormModule,
    GenericCodeMaintenanceQueryButtonRowModule,
    TipDateFieldModule,
    UIRouterModule.forChild({
      states: [
        dmEscalationQueryState
      ]
    }),
  ],
  declarations: [DmEscalationQuery]
})
class DmEscalationQueryModule { }

export { DmEscalationQueryModule };
