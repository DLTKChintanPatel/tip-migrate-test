import {Ng2StateDeclaration} from "@uirouter/angular";
import {TmSkillsExpiration} from './tmSkillsExpiration.component';

export const tmSkillsExpirationState: Ng2StateDeclaration = { 
  name: "app.trainingmanagement.tmreports.skillsexpiration",
  url: "/skillsexpiration",
  component: TmSkillsExpiration
};