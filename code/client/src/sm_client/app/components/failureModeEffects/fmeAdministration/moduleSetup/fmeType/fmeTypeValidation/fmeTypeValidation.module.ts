import { FormsModule } from '@angular/forms';
import { TipAttributeDirectivesModule } from '../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { fmeTypeValidationState } from "./fmeTypeValidation.state";
import { FmeTypeValidationComponent } from "./fmeTypeValidation.component";
import { CommonModule } from "@angular/common";

@NgModule({
    imports: [
        CommonModule,
        TipAttributeDirectivesModule,
        FormsModule,
        UIRouterModule.forChild({
            states: [
                fmeTypeValidationState
            ]
        }),
    ],
    declarations: [FmeTypeValidationComponent],
})
class FmeTypeValidationModule {};
export { FmeTypeValidationModule };