import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { tmCourseTemplateListState } from ...;
import { TmCourseTemplateList } from "./tmCourseTemplateList.component";
import { QueryBuilderModule } from "../../../tipBasicComponents/query-builder/query-builder.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        QueryBuilderModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [TmCourseTemplateList],
    
})

class TmCourseTemplateListModule{};
export {TmCourseTemplateListModule};