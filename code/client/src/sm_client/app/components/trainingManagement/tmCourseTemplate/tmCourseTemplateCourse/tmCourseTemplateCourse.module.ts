import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";
import { DxHtmlEditorModule } from "devextreme-angular";

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { SkillLevelFindFormModule } from "src/sm_client/app/components/common/findFormAngular/skillLevelFindForm/skillLevelFindForm.module";
import { PersonnelIdFindFormModule } from "src/sm_client/app/components/common/findFormAngular/personnelIdFindForm/personnelIdFindForm.module";
import { TmCourseTemplateCourse } from './tmCourseTemplateCourse.component';
@NgModule({
    declarations: [
        TmCourseTemplateCourse
    ],
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        DxHtmlEditorModule,
        TipAttachmentBarModule,
        TipAttributeDirectivesModule,
        SkillLevelFindFormModule,
        PersonnelIdFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
            {
                path: '',
                component: TmCourseTemplateCourse
            }
]),
    ],
})
export class TmCourseTemplateCourseModule {}