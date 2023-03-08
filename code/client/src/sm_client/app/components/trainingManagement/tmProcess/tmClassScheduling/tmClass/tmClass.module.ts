import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { tmClassState } from "./tmClass.state";
import { TmClassComponent } from "./tmClass.component";
import { PersonnelIdFindFormModule } from "src/sm_client/app/components/common/findFormAngular/personnelIdFindForm/personnelIdFindForm.module";
import { SkillLevelFindFormModule } from "src/sm_client/app/components/common/findFormAngular/skillLevelFindForm/skillLevelFindForm.module";
import { CourseTemplateFindFormModule } from "src/sm_client/app/components/common/findFormAngular/courseTemplateFindForm/courseTemplateFindForm.module";
import { DxHtmlEditorModule } from "devextreme-angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { LoginIdFindFormModule } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { TipInfoDrilldownModule } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.module";
import { TipDateFieldModule } from "src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipInfoDrilldownModule,
        LoginIdFindFormModule,
        PersonnelIdFindFormModule,
        SkillLevelFindFormModule,
        CourseTemplateFindFormModule,
        DxHtmlEditorModule,
        TipAttachmentBarModule,
        TipAttributeDirectivesModule,
        TipDateFieldModule,
        UIRouterModule.forChild({
          states: [tmClassState]
        }),
    ],
    declarations: [TmClassComponent],
})
export class TmClassModule {}