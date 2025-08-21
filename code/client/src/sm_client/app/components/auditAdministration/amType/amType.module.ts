import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { CommonModule } from "@angular/common";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { AmTypeListModule } from "./amTypeList/amTypeList.module";
import { AmTypeComponent } from './amType.component';
import { AmTypeActivationModule } from "./amTypeActivation/amTypeActivation.module";
import { AmTypeIntegrationModule } from "./amTypeIntegration/amTypeIntegration.module";
import { AmTypeCriteriaModule } from "./amTypeCriteria/amTypeCriteria.module";
import { AmTypePopUpModule } from "./amTypePopUp/amTypePopUp.module";
import { AmTypeEscalationModule } from "./amTypeEscalation/amTypeEscalation.module";
import { AmTypeValidationModule } from "./amTypeValidation/amTypeValidation.module";
import { AmTypeCommentsModule } from "./amTypeComments/amTypeComments.module";
import { AmTypeRelationsModule } from "./amTypeRelations/amTypeRelations.module";
import { AmTypeUiConfigModule } from "./amTypeUiConfig/amTypeUiConfig.module";
import { FormsModule } from '@angular/forms';

@NgModule({
    imports: [ 
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        AmTypeListModule,
        AmTypeActivationModule,
        AmTypeIntegrationModule,
        AmTypeCriteriaModule,
        AmTypePopUpModule,
        AmTypeEscalationModule,
        AmTypeValidationModule,
        AmTypeCommentsModule,
        AmTypeUiConfigModule,
        AmTypeRelationsModule
    ],
    declarations: [AmTypeComponent],
})
class AmTypeModule { }

export { AmTypeModule };