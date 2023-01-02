import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { tmCourseTemplateListState } from "./tmCourseTemplateList.state";
import { TmCourseTemplateList } from "./tmCourseTemplateList.component";
import { QueryBuilderModule } from "../../../tipBasicComponents/query-builder/query-builder.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        QueryBuilderModule,
        UIRouterModule.forChild({
            states: [
                tmCourseTemplateListState
            ]
        }),
    ],
    declarations: [TmCourseTemplateList],
    entryComponents: []
})

class TmCourseTemplateListModule{};
export {TmCourseTemplateListModule};