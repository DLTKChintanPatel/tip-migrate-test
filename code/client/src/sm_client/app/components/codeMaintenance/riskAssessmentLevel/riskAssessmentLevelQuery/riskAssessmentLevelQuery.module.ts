import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { RiskAssessmentLevelQuery } from './riskAssessmentLevelQuery.component';
import { DxCheckBoxModule } from "devextreme-angular";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from "@angular/common";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
@NgModule({
    imports: [
        DxCheckBoxModule,
        FormsModule,
        TipTrimSpaceModule,
        BrowserModule,
        CommonModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        RiskAssessmentLevelQuery
    ],
})
class RiskAssessmentLevelQueryModule { }
 
export { RiskAssessmentLevelQueryModule };