import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { CorrectiveActionCodeQuery } from './correctiveActionCodeQuery.component';
import { DxCheckBoxModule } from "devextreme-angular";
import { FormsModule } from "@angular/forms";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';

@NgModule({
    imports: [
        DxCheckBoxModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        BrowserModule,
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([]),
        CorrectiveActionCodeQuery
    ],
})
class CorrectiveActionCodeQueryModule { }
 
export { CorrectiveActionCodeQueryModule };