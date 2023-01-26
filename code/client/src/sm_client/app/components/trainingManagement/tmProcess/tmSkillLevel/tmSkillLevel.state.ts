import {Ng2StateDeclaration} from "@uirouter/angular";
import {TmSkillLevel} from './tmSkillLevel.component';

export const tmSkillLevelState: Ng2StateDeclaration = { 
  name: "app.trainingmanagement.tmskilllevel",
  url: "/tmskilllevel",
  component: TmSkillLevel,
  abstract: true
};