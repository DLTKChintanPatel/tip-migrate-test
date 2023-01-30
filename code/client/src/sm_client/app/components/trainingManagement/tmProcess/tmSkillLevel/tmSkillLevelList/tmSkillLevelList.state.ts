import {Ng2StateDeclaration} from "@uirouter/angular";
import {TmSkillLevelList} from './tmSkillLevelList.component';

export const tmSkillLevelListState: Ng2StateDeclaration = { 
  name: "app.trainingmanagement.tmskilllevel.tmskilllevellist",
  url: "/tmskilllevellist",
  component: TmSkillLevelList
};