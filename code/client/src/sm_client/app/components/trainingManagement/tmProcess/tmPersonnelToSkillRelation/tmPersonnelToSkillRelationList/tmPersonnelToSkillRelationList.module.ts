import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { tmPersonnelToSkillRelationListState } from ...;
import { CommonModule } from "@angular/common";
import { TmPersonnelToSkillRelationListComponent } from './tmPersonnelToSkillRelationList.component';
import { QueryBuilderModule } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.module';

@NgModule({
    imports: [
        CommonModule,
        QueryBuilderModule,
        GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [TmPersonnelToSkillRelationListComponent],
    
})
class TmPersonnelToSkillRelationListModule {};
export { TmPersonnelToSkillRelationListModule };