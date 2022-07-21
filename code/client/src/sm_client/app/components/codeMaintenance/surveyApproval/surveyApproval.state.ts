import {Ng2StateDeclaration} from "@uirouter/angular";
import {SurveyApproval} from './surveyApproval.component';

export const surveyApprovalState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.surveyapproval",
  url: "/surveyapproval",
  component: SurveyApproval,
  abstract: true
};