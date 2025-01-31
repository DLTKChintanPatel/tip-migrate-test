import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { tmCourseTemplateCourseState } from "./tmCourseTemplateCourse.state";
import { TmCourseTemplateCourse } from "./tmCourseTemplateCourse.component";
import { FormsModule } from "@angular/forms";
import { DxHtmlEditorModule } from "devextreme-angular";
import { TipAttachmentBarModule } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { SkillLevelFindFormModule } from "../../../common/findFormAngular/skillLevelFindForm/skillLevelFindForm.module";
import { PersonnelIdFindFormModule } from "../../../common/findFormAngular/personnelIdFindForm/personnelIdFindForm.module";
import { CommonModule } from "@angular/common";
import { BrowserModule } from "@angular/platform-browser";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";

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
        UIRouterModule.forChild({
            states: [
                tmCourseTemplateCourseState
            ]
        }),
    ],
    declarations: [TmCourseTemplateCourse],
    
})
class TmCourseTemplateCourseModule{};
export { TmCourseTemplateCourseModule };