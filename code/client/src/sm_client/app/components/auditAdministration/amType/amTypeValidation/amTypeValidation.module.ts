import { FormsModule } from '@angular/forms';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { amTypeValidationState } from "./amTypeValidation.state";
import { AmTypeValidationComponent } from "./amTypeValidation.component";
import { CommonModule } from "@angular/common";

@NgModule({
    imports: [
        CommonModule,
        TipAttributeDirectivesModule,
        FormsModule,
        UIRouterModule.forChild({
            states: [
                amTypeValidationState
            ]
        }),
    ],
    declarations: [AmTypeValidationComponent],
})
class AmTypeValidationModule {};
export { AmTypeValidationModule };