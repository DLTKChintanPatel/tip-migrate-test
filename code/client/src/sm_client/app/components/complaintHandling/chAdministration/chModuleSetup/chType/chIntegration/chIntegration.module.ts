import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxCheckBoxModule } from "devextreme-angular";
import { ChIntegrationComponent } from "./chIntegration.component";
import { chIntegrationState } from "./chIntegration.state";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                chIntegrationState
            ],
        }),
    ],
    declarations: [ChIntegrationComponent]
})

class ChIntegrationModule {  }

export { ChIntegrationModule }