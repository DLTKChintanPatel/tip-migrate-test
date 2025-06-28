import {Ng2StateDeclaration} from "@uirouter/angular";
import {TmSkillClassificationList} from './tmSkillClassificationList.component';

export const tmSkillClassificationListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.tmskillclassification.tmskillclassificationlist",
  url: "/tmskillclassificationlist",
  component: TmSkillClassificationList
};