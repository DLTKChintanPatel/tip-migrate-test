import { FormsModule } from '@angular/forms';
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