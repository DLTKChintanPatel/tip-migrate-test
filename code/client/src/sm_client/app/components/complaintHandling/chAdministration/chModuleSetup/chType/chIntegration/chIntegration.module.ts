import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxCheckBoxModule } from "devextreme-angular";
import { ChIntegrationComponent } from "./chIntegration.component";
import { chIntegrationState } from "./chIntegration.state";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule,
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