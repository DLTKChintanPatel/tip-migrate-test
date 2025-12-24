import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { RouterModule } from "@angular/router";
import { SubscriptionIdentifierFormView } from './subscriptionIdentifierFormView.component';
import { FormsModule } from "@angular/forms";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { CommonModule } from "@angular/common";

import { DxCheckBoxModule } from 'devextreme-angular';
// MIGRATION: Replacing UI-Router with Angular Router
// 
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled

@NgModule({
    imports: [
        FormsModule,
        TipTrimSpaceModule,
        CommonModule,
        TipAttributeDirectivesModule,
        DxCheckBoxModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([]),  // Modal component - no routing needed
        SubscriptionIdentifierFormView
    ],
})
class SubscriptionIdentifierFormViewModule { }
 
export { SubscriptionIdentifierFormViewModule };