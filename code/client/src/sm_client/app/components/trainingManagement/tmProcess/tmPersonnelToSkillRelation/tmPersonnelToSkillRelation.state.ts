import { Ng2StateDeclaration } from "@uirouter/angular";
import { TmPersonnelToSkillRelationComponent } from "./tmPersonnelToSkillRelation.component";

export const tmPersonnelToSkillRelationState: Ng2StateDeclaration = {
    name: 'app.trainingmanagement.tmpersonneltoskillrelation',
    url: '/tmpersonneltoskillrelation',
    component: TmPersonnelToSkillRelationComponent,
    abstract: true
}