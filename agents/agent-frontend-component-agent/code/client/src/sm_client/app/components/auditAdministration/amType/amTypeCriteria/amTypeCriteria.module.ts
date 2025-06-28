import { FormsModule } from '@angular/forms';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { amTypeCriteriaState } from "./amTypeCriteria.state";
import { AmTypeCriteriaComponent } from "./amTypeCriteria.component";
import { CommonModule } from "@angular/common";

@NgModule({
    imports: [
        CommonModule,
        TipAttributeDirectivesModule,
        FormsModule,
        UIRouterModule.forChild({
            states: [
                amTypeCriteriaState
            ]
        }),
    ],
    declarations: [AmTypeCriteriaComponent],
})
class AmTypeCriteriaModule {};
export { AmTypeCriteriaModule };