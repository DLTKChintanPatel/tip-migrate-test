import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { fmeTypeActivationState } from "./fmeTypeActivation.state";
import { FmeTypeActivationComponent } from "./fmeTypeActivation.component";
import { CommonModule } from "@angular/common";
import { DxCheckBoxModule } from 'devextreme-angular';

@NgModule({
    imports: [
        CommonModule,
        TipAttributeDirectivesModule,
        FormsModule,
		TipTrimSpaceModule,
        DxCheckBoxModule,
        UIRouterModule.forChild({
            states: [
                fmeTypeActivationState
            ]
        }),
    ],
    declarations: [FmeTypeActivationComponent],
})
class FmeTypeActivationModule {};
export { FmeTypeActivationModule };