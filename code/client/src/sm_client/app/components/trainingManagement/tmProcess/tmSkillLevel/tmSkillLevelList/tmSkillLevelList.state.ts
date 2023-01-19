import {Ng2StateDeclaration} from "@uirouter/angular";
import {TmSkillLevelList} from './tmSkillLevelList.component';

export const tmSkillLevelListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.tmskilllevel.tmskilllevellist",
  url: "/tmskilllevellist",
  component: TmSkillLevelList
};