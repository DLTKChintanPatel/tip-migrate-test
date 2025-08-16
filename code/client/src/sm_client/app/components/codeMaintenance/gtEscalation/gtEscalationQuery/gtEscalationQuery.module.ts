import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from '../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { gtEscalationQueryState } from './gtEscalationQuery.state';
import { GtEscalationQuery } from './gtEscalationQuery.component';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { DxCheckBoxModule } from "devextreme-angular";
import { TipAttributeDirectivesModule } from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { GenericCodeMaintenanceQueryModule } from "../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import { AssetNumberFindFormModule } from "../../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import { TipDateFieldModule } from "../../../tipBasicComponents/tip-date-field/tip-date-field.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    DxCheckBoxModule,
    GenericCodeMaintenanceQueryModule,
    GenericCodeMaintenanceQueryButtonRowModule,
    AssetNumberFindFormModule,
    TipDateFieldModule,
    UIRouterModule.forChild({
      states: [
        gtEscalationQueryState
      ]
    }),
  ],
  declarations: [GtEscalationQuery]
})
class GtEscalationQueryModule { }

export { GtEscalationQueryModule };
