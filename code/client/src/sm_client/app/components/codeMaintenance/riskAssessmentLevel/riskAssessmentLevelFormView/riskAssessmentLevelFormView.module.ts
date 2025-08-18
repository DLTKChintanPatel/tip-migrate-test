import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { riskAssessmentLevelFormViewState } from ...;
import { RiskAssessmentLevelFormView } from './riskAssessmentLevelFormView.component';
import { FormsModule } from "@angular/forms";
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from "@angular/common";
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';


@NgModule({
  imports: [
    FormsModule,
		TipTrimSpaceModule,
    BrowserModule,
    CommonModule,
    TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [RiskAssessmentLevelFormView]
})
class RiskAssessmentLevelFormViewModule { }
 
export { RiskAssessmentLevelFormViewModule };