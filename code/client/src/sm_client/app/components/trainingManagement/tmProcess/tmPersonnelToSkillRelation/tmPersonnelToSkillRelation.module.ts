import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { tmPersonnelToSkillRelationState } from "./tmPersonnelToSkillRelation.state";
import { TmPersonnelToSkillRelationComponent } from "./tmPersonnelToSkillRelation.component";
import { FormsModule } from "@angular/forms";
import { TmPersonnelToSkillRelationListModule } from "./tmPersonnelToSkillRelationList/tmPersonnelToSkillRelationList.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        UIRouterModule.forChild({
            states: [tmPersonnelToSkillRelationState]
        }),
        TmPersonnelToSkillRelationListModule,
    ],
    declarations: [TmPersonnelToSkillRelationComponent]
})

class TmPersonnelToSkillRelationModule {};
export { TmPersonnelToSkillRelationModule }