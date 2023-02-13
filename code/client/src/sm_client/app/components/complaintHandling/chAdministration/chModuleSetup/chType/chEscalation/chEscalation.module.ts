import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { NotificationTemplateFindFormModule } from "src/sm_client/app/components/common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.module";
import { ChEscalationComponent } from "./chEscalation.component";
import { chEscalationState } from "./chEscalation.state";


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        NotificationTemplateFindFormModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                chEscalationState
            ],
        }),
    ],
    declarations: [ChEscalationComponent]
})

class ChEscalationModule {  }

export { ChEscalationModule };