import { GridModule } from '../../../../tipBasicComponents/grid/grid.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { tmPersonnelToSkillRelationListState } from "./tmPersonnelToSkillRelationList.state";
import { CommonModule } from "@angular/common";
import { TmPersonnelToSkillRelationListComponent } from './tmPersonnelToSkillRelationList.component';
import { QueryBuilderModule } from '../../../../tipBasicComponents/query-builder/query-builder.module';

@NgModule({
    imports: [
        CommonModule,
        QueryBuilderModule,
        GridModule,
        UIRouterModule.forChild({
            states: [
                tmPersonnelToSkillRelationListState
            ]
        }),
    ],
    declarations: [TmPersonnelToSkillRelationListComponent],
    
})
class TmPersonnelToSkillRelationListModule {};
export { TmPersonnelToSkillRelationListModule };