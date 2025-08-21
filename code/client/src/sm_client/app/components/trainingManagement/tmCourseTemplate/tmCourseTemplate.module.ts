import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { TmCourseTemplate } from "./tmCourseTemplate.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { TmCourseTemplateListModule } from "./tmCourseTemplateList/tmCourseTemplateList.module";
import { TmCourseTemplateCourseModule } from "./tmCourseTemplateCourse/tmCourseTemplateCourse.module";
import { TipAttachmentBarModule } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module';

@NgModule({
    imports: [
        CommonModule,
        TipAttachmentBarModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        TmCourseTemplateListModule,
        TmCourseTemplateCourseModule],
    declarations: [TmCourseTemplate],
    
})
class TmCourseTemplateModule{}
export {TmCourseTemplateModule};