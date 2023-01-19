import {Ng2StateDeclaration} from "@uirouter/angular";
import { TmSkillLevelDetail } from "./tmSkillLevelDetail.component";

export const tmSkillLevelTrainingState: Ng2StateDeclaration = { 
  name: "app.trainingmanagement.tmskilllevel.tmskillleveltraining",
  url: "/tmskillleveltraining",
  component: TmSkillLevelDetail
};