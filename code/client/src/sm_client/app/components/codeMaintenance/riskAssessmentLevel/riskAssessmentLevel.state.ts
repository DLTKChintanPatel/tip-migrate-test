import {Ng2StateDeclaration} from "@uirouter/angular";
import {RiskAssessmentLevel} from './riskAssessmentLevel.component';
 
export const riskAssessmentLevelState: Ng2StateDeclaration = {
  name: "app.mdriskassessmentlevel",
  url: "/mdriskassessmentlevel",
  component: RiskAssessmentLevel,
  abstract: true
};