import {Ng2StateDeclaration} from "@uirouter/angular";
import {TmSurveyFollowUpFreq} from './tmSurveyFollowUpFreq.component';

export const tmSurveyFollowUpFreqState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.tmsurveyfollowupfreq",
  url: "/tmsurveyfollowupfreq",
  component: TmSurveyFollowUpFreq,
  abstract: true
};