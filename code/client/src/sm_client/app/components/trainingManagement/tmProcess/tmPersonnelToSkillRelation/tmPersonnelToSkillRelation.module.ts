import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { tmPersonnelToSkillRelationState } from ...;
import { TmPersonnelToSkillRelationComponent } from "./tmPersonnelToSkillRelation.component";
import { FormsModule } from "@angular/forms";
import { TmPersonnelToSkillRelationListModule } from "./tmPersonnelToSkillRelationList/tmPersonnelToSkillRelationList.module";
import { TmSkillRelationListModule } from "./tmSkillRelationList/tmSkillRelationList.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        TmPersonnelToSkillRelationListModule,
        TmSkillRelationListModule,
    ],
    declarations: [TmPersonnelToSkillRelationComponent]
})

class TmPersonnelToSkillRelationModule {};
export { TmPersonnelToSkillRelationModule }
