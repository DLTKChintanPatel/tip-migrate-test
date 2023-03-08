import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { EmailIntegrationEscalationComponent } from "./emailIntegrationEscalation.component";
import { emailIntegrationEscalationState } from "./emailIntegrationEscalation.state";



@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        UIRouterModule.forChild({
            states: [
                emailIntegrationEscalationState
            ]
        }),
    ],
    declarations: [ EmailIntegrationEscalationComponent ]
})

export class EmailIntegrationEscalationModule {};