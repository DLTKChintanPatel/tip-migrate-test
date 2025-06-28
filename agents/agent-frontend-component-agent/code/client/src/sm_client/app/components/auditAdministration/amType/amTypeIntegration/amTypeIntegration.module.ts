import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { amTypeIntegrationState } from "./amTypeIntegration.state";
import { AmTypeIntegrationComponent } from "./amTypeIntegration.component";
import { CommonModule } from "@angular/common";

@NgModule({
    imports: [
        CommonModule,
        TipAttributeDirectivesModule,
        FormsModule,
		TipTrimSpaceModule,
        UIRouterModule.forChild({
            states: [
                amTypeIntegrationState
            ]
        }),
    ],
    declarations: [AmTypeIntegrationComponent],
})
class AmTypeIntegrationModule {};
export { AmTypeIntegrationModule };