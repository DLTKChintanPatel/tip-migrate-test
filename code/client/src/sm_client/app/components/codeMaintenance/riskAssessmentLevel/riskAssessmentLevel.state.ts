import {Ng2StateDeclaration} from "@uirouter/angular";
import {RiskAssessmentLevel} from './riskAssessmentLevel.component';
 
export const riskAssessmentLevelState: Ng2StateDeclaration = {
  name: "app.codemaintenance.riskassessmentlevel",
  url: "/riskassessmentlevel",
  component: RiskAssessmentLevel,
  abstract: true
};