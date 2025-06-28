import {Ng2StateDeclaration} from "@uirouter/angular";
import {TmSkillClassification} from './tmSkillClassification.component';

export const tmSkillClassificationState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.tmskillclassification",
  url: "/tmskillclassification",
  component: TmSkillClassification,
  abstract: true
};