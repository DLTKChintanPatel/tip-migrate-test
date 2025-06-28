import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { riskAssessmentLevelListState } from './riskAssessmentLevelList.state';
import { RiskAssessmentLevelList } from './riskAssessmentLevelList.component';
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
 
@NgModule({
  imports: [
    GridModule,
    UIRouterModule.forChild({
      states: [
        riskAssessmentLevelListState
      ]
    }),
  ],
  declarations: [RiskAssessmentLevelList]
})
class RiskAssessmentLevelListModule { }
 
export { RiskAssessmentLevelListModule };