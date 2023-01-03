import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { TmCourseTemplate } from "./tmCourseTemplate.component";
import { tmCourseTemplateState } from "./tmCourseTemplate.state";
import { TmCourseTemplateListModule } from "./tmCourseTemplateList/tmCourseTemplateList.module";
import { TmCourseTemplateCourseModule } from "./tmCourseTemplateCourse/tmCourseTemplateCourse.module";

@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                tmCourseTemplateState
            ]
        }),
        TmCourseTemplateListModule,
        TmCourseTemplateCourseModule,
    ],
    declarations: [TmCourseTemplate],
    entryComponents: []
})
class TmCourseTemplateModule{}
export {TmCourseTemplateModule};