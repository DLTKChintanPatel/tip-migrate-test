import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { RiskAssessmentLevelQueryModule } from './riskAssessmentLevelQuery/riskAssessmentLevelQuery.module';
import { RiskAssessmentLevelListModule } from './riskAssessmentLevelList/riskAssessmentLevelList.module';
import { RiskAssessmentLevelFormViewModule } from './riskAssessmentLevelFormView/riskAssessmentLevelFormView.module';
import { RiskAssessmentLevel }  from './riskAssessmentLevel.component';
import { riskAssessmentLevelState } from './riskAssessmentLevel.state';

@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        riskAssessmentLevelState
      ]
    }),
    RiskAssessmentLevelQueryModule,
    RiskAssessmentLevelListModule,
    RiskAssessmentLevelFormViewModule
  ],
  declarations: [ RiskAssessmentLevel ],
  entryComponents: []
})
class RiskAssessmentLevelModule { }

export { RiskAssessmentLevelModule };
