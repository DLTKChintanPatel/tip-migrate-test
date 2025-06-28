import {Ng2StateDeclaration} from "@uirouter/angular";
import {SurveyApprovalList} from './surveyApprovalList.component';

export const surveyApprovalListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.surveyapproval.surveyapprovallist",
  url: "/surveyapprovallist",
  component: SurveyApprovalList
};