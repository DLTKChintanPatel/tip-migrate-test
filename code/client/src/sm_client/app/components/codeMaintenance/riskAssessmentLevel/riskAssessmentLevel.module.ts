import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { RiskAssessmentLevelQueryModule } from './riskAssessmentLevelQuery/riskAssessmentLevelQuery.module';
import { RiskAssessmentLevelListModule } from './riskAssessmentLevelList/riskAssessmentLevelList.module';
import { RiskAssessmentLevelFormViewModule } from './riskAssessmentLevelFormView/riskAssessmentLevelFormView.module';
import { RiskAssessmentLevel }  from './riskAssessmentLevel.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { riskAssessmentLevelState } from ...;

@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule    RiskAssessmentLevelQueryModule,
    RiskAssessmentLevelListModule,
    RiskAssessmentLevelFormViewModule
  ],
  declarations: [ RiskAssessmentLevel ],
  
})
class RiskAssessmentLevelModule { }

export { RiskAssessmentLevelModule };
