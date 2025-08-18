import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { TmCourseTemplate } from "./tmCourseTemplate.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { tmCourseTemplateState } from ...;
import { TmCourseTemplateListModule } from "./tmCourseTemplateList/tmCourseTemplateList.module";
import { TmCourseTemplateCourseModule } from "./tmCourseTemplateCourse/tmCourseTemplateCourse.module";
import { TipAttachmentBarModule } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";

@NgModule({
    imports: [
        CommonModule,
        TipAttachmentBarModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        TmCourseTemplateListModule,
        TmCourseTemplateCourseModule,
    ],
    declarations: [TmCourseTemplate],
    
})
class TmCourseTemplateModule{}
export {TmCourseTemplateModule};