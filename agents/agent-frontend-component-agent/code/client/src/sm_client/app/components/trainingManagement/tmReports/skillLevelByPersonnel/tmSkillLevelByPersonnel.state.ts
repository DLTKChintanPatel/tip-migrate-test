import {Ng2StateDeclaration} from "@uirouter/angular";
import {TmSkillLevelByPersonnel} from './tmSkillLevelByPersonnel.component';

export const tmSkillLevelByPersonnelState: Ng2StateDeclaration = { 
  name: "app.trainingmanagement.tmreports.skilllevelbypersonnel",
  url: "/skilllevelbypersonnel",
  component: TmSkillLevelByPersonnel
};