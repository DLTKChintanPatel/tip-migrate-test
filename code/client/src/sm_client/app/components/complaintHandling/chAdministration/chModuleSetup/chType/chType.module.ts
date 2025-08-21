import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { ChActivationModule } from "./chActivation/chActivation.module";
import { ChIntegrationModule } from "./chIntegration/chIntegration.module";
import { ChTypeComponent } from "./chType.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { ChTypeListModule } from "./chTypeList/chTypeList.module";
import { ChCodeUsageModule } from "./chCodeUsage/chCodeUsage.module";
import { ChTypeCommentsModule } from "./chTypeComments/chTypeComments.module";
import { ChVoidRevisionReassignmentModule } from "./chVoidRevisionReassignment/chVoidRevisionReassignment.module";
import { ChEscalationModule } from "./chEscalation/chEscalation.module";
import { ChDefaultsModule } from "./chDefaults/chDefaults.module";
import { ChTypeRelationsModule } from "./chTypeRelations/chTypeRelations.module";
import { ChTypeUiConfigModule } from "./chTypeUiConfig/chTypeUiConfig.module";
import { ChTypePopupModule } from './chTypePopup/chTypePopup.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: UIRouterModule removed - using Angular Router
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
    declarations: [ChTypeComponent],
})

@NgModule({
  imports: [],
  declarations: [],
  exports: [],
})
class ChTypeModule {  }

export { ChTypeModule };
