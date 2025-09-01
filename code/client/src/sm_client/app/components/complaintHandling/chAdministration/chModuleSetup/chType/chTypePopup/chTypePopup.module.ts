import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";

import { ChTypePopup }  from './chTypePopup.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
// MIGRATION: Import from correct location - Fixed path and module name
import { FiveWhyPopUpModule } from '../../../../../5WhyPopup/5WhyPopup.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        FiveWhyPopUpModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])  // Modal component - no routing needed,
        ChTypePopup
    ]
})
export class ChTypePopupModule {}
