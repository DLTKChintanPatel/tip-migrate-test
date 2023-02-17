import { FormsModule } from '@angular/forms';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { fmeTypeIntegrationState } from "./fmeTypeIntegration.state";
import { FmeTypeIntegrationComponent } from "./fmeTypeIntegration.component";
import { CommonModule } from "@angular/common";

@NgModule({
    imports: [
        CommonModule,
        TipAttributeDirectivesModule,
        FormsModule,
        UIRouterModule.forChild({
            states: [
                fmeTypeIntegrationState
            ]
        }),
    ],
    declarations: [FmeTypeIntegrationComponent],
})
class FmeTypeIntegrationModule {};
export { FmeTypeIntegrationModule };