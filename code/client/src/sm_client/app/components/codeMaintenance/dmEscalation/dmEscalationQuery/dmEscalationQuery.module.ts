import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { dmEscalationQueryState } from ...;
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
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [DmEscalationQuery]
})
class DmEscalationQueryModule { }

export { DmEscalationQueryModule };
