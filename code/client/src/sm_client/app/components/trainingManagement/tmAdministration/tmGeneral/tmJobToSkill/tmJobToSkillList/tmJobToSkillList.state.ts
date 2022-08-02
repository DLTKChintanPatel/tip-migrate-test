import {Ng2StateDeclaration} from "@uirouter/angular";
import {TmJobToSkillList} from './tmJobToSkillList.component';

export const tmJobToSkillListState: Ng2StateDeclaration = { 
  name: "app.trainingmanagement.tmjobtoskill.tmjobtoskilllist",
  url: "/tmjobtoskilllist",
  component: TmJobToSkillList
};