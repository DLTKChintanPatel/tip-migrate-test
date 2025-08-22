import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { TmCourseTemplateCourse } from "./tmCourseTemplateCourse.component";
import { FormsModule } from "@angular/forms";
import { DxHtmlEditorModule } from "devextreme-angular";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { SkillLevelFindFormModule } from "src/sm_client/app/components/common/findFormAngular/skillLevelFindForm/skillLevelFindForm.module";
import { PersonnelIdFindFormModule } from "src/sm_client/app/components/common/findFormAngular/personnelIdFindForm/personnelIdFindForm.module";
import { CommonModule } from "@angular/common";
import { BrowserModule } from "@angular/platform-browser";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        BrowserModule,
        DxHtmlEditorModule,
        TipAttachmentBarModule,
        TipAttributeDirectivesModule,
        SkillLevelFindFormModule,
        PersonnelIdFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([]),
        TmCourseTemplateCourse
    ],
})
class TmCourseTemplateCourseModule{};
export { TmCourseTemplateCourseModule };