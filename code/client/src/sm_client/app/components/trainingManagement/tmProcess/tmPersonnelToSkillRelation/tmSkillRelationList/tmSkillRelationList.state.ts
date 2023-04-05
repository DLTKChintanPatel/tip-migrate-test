import { Ng2StateDeclaration } from "@uirouter/angular";
import { TmSkillRelationListComponent } from "./tmSkillRelationList.component";

export const tmSkillRelationListState: Ng2StateDeclaration = {
    name: 'app.trainingmanagement.tmpersonneltoskillrelation.tmskillrelationlist',
    url: '/tmskillrelationlist',
    component: TmSkillRelationListComponent
}