import { FormsModule } from '@angular/forms';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// // MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { AmTypePopUpComponent } from "./amTypePopUp.component";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { TipPopupModule } from 'src/sm_client/app/components/tipBasicComponents/tip-popup/tip-popup.module';

@NgModule({
    imports: [
        CommonModule,
        TipAttributeDirectivesModule,
        FormsModule,
        TipPopupModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])  // Modal component - no routing needed,
        AmTypePopUpComponent
    ],
})
class AmTypePopUpModule {};

export { AmTypePopUpModule };