import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { ChActivationModule } from "./chActivation/chActivation.module";
import { ChIntegrationModule } from "./chIntegration/chIntegration.module";
import { ChTypeComponent } from "./chType.component";
import { chTypeState } from "./chType.state";
import { ChTypeListModule } from "./chTypeList/chTypeList.module";
import { ChCodeUsageModule } from "./chCodeUsage/chCodeUsage.module";
import { ChForceCodeUsageModule } from "./chCodeUsage/chForceCodeUsage/chForceCodeUsage.module";
import { ChGeneralCodeUsageModule } from "./chCodeUsage/chGeneralCodeUsage/chGeneralCodeUsage.module";
import { ChTypeCommentsModule } from "./chTypeComments/chTypeComments.module";
import { ChVoidRevisionReassignmentModule } from "./chVoidRevisionReassignment/chVoidRevisionReassignment.module";
import { ChEscalationModule } from "./chEscalation/chEscalation.module";
import { ChDefaultsModule } from "./chDefaults/chDefaults.module";
import { ChTypeRelationsModule } from "./chTypeRelations/chTypeRelations.module";
import { ChTypeUiConfigModule } from "./chTypeUiConfig/chTypeUiConfig.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
    imports: [
        CommonModule,
        UIRouterModule,
        FormsModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                chTypeState
            ]
        }),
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
    ],
    declarations: [ChTypeComponent]
})

class ChTypeModule {  }

export { ChTypeModule };
