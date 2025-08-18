import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { ChActivationModule } from "./chActivation/chActivation.module";
import { ChIntegrationModule } from "./chIntegration/chIntegration.module";
import { ChTypeComponent } from "./chType.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { chTypeState } from ...;
import { ChTypeListModule } from "./chTypeList/chTypeList.module";
import { ChCodeUsageModule } from "./chCodeUsage/chCodeUsage.module";
import { ChTypeCommentsModule } from "./chTypeComments/chTypeComments.module";
import { ChVoidRevisionReassignmentModule } from "./chVoidRevisionReassignment/chVoidRevisionReassignment.module";
import { ChEscalationModule } from "./chEscalation/chEscalation.module";
import { ChDefaultsModule } from "./chDefaults/chDefaults.module";
import { ChTypeRelationsModule } from "./chTypeRelations/chTypeRelations.module";
import { ChTypeUiConfigModule } from "./chTypeUiConfig/chTypeUiConfig.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { ChTypePopupModule } from "./chTypePopup/chTypePopup.module";

@NgModule({
    imports: [
        CommonModule,
        UIRouterModule,
        FormsModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        ChTypeListModule,
        ChActivationModule,
        ChIntegrationModule,
        ChCodeUsageModule,
        ChVoidRevisionReassignmentModule,
        ChEscalationModule,
        ChDefaultsModule,
        ChTypeCommentsModule,
        ChTypeRelationsModule,
        ChTypeUiConfigModule,
        ChTypePopupModule
    ],
    declarations: [ChTypeComponent]
})

class ChTypeModule {  }

export { ChTypeModule };
