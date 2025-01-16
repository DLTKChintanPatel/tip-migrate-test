import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { riskAssessmentLevelQueryState } from './riskAssessmentLevelQuery.state';
import { RiskAssessmentLevelQuery } from './riskAssessmentLevelQuery.component';
import { DxCheckBoxModule } from "devextreme-angular";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from "@angular/common";
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
  imports: [
    DxCheckBoxModule,
    FormsModule,
		TipTrimSpaceModule,
    BrowserModule,
    CommonModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        riskAssessmentLevelQueryState
      ]
    }),
  ],
  declarations: [RiskAssessmentLevelQuery]
})
class RiskAssessmentLevelQueryModule { }
 
export { RiskAssessmentLevelQueryModule };