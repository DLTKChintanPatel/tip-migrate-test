import {Ng2StateDeclaration} from "@uirouter/angular";
import {SurveyApprovalQuery} from './surveyApprovalQuery.component';

export const surveyApprovalQueryState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.surveyapproval.surveyapprovalquery",
  url: "/surveyapprovalquery",
  component: SurveyApprovalQuery
};