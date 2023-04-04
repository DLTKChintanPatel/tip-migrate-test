import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { tmPersonnelToSkillRelationState } from "./tmPersonnelToSkillRelation.state";
import { TmPersonnelToSkillRelationComponent } from "./tmPersonnelToSkillRelation.component";
import { FormsModule } from "@angular/forms";
import { TmPersonnelToSkillRelationListModule } from "./tmPersonnelToSkillRelationList/tmPersonnelToSkillRelationList.module";
import { TmSkillRelationListModule } from "./tmSkillRelationList/tmSkillRelationList.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        UIRouterModule.forChild({
            states: [tmPersonnelToSkillRelationState]
        }),
        TmPersonnelToSkillRelationListModule,
        TmSkillRelationListModule,
    ],
    declarations: [TmPersonnelToSkillRelationComponent]
})

class TmPersonnelToSkillRelationModule {};
export { TmPersonnelToSkillRelationModule }
