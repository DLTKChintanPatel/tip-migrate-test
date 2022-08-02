import {Ng2StateDeclaration} from "@uirouter/angular";
import {TmJobToSkill} from './tmJobToSkill.component';

export const tmJobToSkillState: Ng2StateDeclaration = { 
  name: "app.trainingmanagement.tmjobtoskill",
  url: "/tmjobtoskill",
  component: TmJobToSkill,
  abstract: true
};