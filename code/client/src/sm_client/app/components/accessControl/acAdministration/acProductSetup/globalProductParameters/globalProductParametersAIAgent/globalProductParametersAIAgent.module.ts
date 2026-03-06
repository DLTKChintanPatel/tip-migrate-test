import {FormsModule} from '@angular/forms';
import {NgModule} from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
import {RouterModule} from "@angular/router";
// MIGRATION: State import disabled
// import {globalProductParametersAIAgentState} from './globalProductParametersAIAgent.state';
import {GlobalProductParametersAIAgentComponent} from './globalProductParametersAIAgent.component';
import {CommonModule} from "@angular/common";
import {
    TipAttributeDirectivesModule
} from "../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        GlobalProductParametersAIAgentComponent,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
            {
                path: '',
            }
        ]),
        TipAttributeDirectivesModule,
    ],
    exports: [GlobalProductParametersAIAgentComponent]
})
class GlobalProductParametersAIAgentModule {
}

export {GlobalProductParametersAIAgentModule};
