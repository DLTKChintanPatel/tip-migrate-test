import {Ng2StateDeclaration} from "@uirouter/angular";
import { RiskAssessmentLevelList } from './riskAssessmentLevelList.component';
 
export const riskAssessmentLevelListState: Ng2StateDeclaration = {
  name: "app.mdriskassessmentlevel.mdriskassessmentlevellist",
  url: "/mdriskassessmentlevellist",
  component: RiskAssessmentLevelList
};