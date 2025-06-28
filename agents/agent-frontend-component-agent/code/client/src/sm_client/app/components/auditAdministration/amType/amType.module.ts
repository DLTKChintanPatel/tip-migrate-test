import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from '@uirouter/angular';
import { amTypeState } from './amType.state';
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
import { FormsModule } from "@angular/forms";

@NgModule({
    imports: [ 
        CommonModule,
        FormsModule,
        UIRouterModule.forChild({
            states: [
                amTypeState
            ]
        }),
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
    declarations: [AmTypeComponent]
})
class AmTypeModule { }
export { AmTypeModule };