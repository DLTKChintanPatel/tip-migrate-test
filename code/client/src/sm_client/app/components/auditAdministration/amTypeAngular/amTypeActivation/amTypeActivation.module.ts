import { NotificationTemplateFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.module';
import { FormsModule } from '@angular/forms';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { amTypeActivationState } from "./amTypeActivation.state";
import { AmTypeActivationComponent } from "./amTypeActivation.component";
import { CommonModule } from "@angular/common";

@NgModule({
    imports: [
        CommonModule,
        TipAttributeDirectivesModule,
        FormsModule,
        NotificationTemplateFindFormModule,
        UIRouterModule.forChild({
            states: [
                amTypeActivationState
            ]
        }),
    ],
    declarations: [AmTypeActivationComponent],
})
class AmTypeActivationModule {};
export { AmTypeActivationModule };