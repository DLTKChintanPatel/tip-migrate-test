import {Ng2StateDeclaration} from "@uirouter/angular";
import {TmJobToSkillRelation} from './tmJobToSkillRelation.component';

export const tmJobToSkillRelationState: Ng2StateDeclaration = { 
  name: "app.trainingmanagement.tmjobtoskill.tmjobtoskillrelation",
  url: "/tmjobtoskillrelation",
  component: TmJobToSkillRelation
};