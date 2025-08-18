import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
// MIGRATION: State files will be converted to Angular Router routes
// import { rskEscalationFormViewState } from ...;
import { RskEscalationFormView } from './rskEscalationFormView.component';
import { TipAttributeDirectivesModule } from '../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { CommonModule } from '@angular/common';
import { RouterModule } from "@angular/router";import { TipInfoDrilldownModule } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.module';
import { TipDateFieldModule } from "../../../../../tipBasicComponents/tip-date-field/tip-date-field.module";

@NgModule({
  imports: [
    FormsModule,
		TipTrimSpaceModule,
    CommonModule,
    LoginIdFindFormModule,
    TipAttributeDirectivesModule,
    TipInfoDrilldownModule,
    GenericCodeMaintenanceFormViewModule,
    TipDateFieldModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [RskEscalationFormView]
})
class RskEscalationFormViewModule { }

export { RskEscalationFormViewModule };
