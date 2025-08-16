import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from '../../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { tmClassState } from "./tmClass.state";
import { TmClassComponent } from "./tmClass.component";
import { PersonnelIdFindFormModule } from "../../../../common/findFormAngular/personnelIdFindForm/personnelIdFindForm.module";
import { SkillLevelFindFormModule } from "../../../../common/findFormAngular/skillLevelFindForm/skillLevelFindForm.module";
import { CourseTemplateFindFormModule } from "../../../../common/findFormAngular/courseTemplateFindForm/courseTemplateFindForm.module";
import { DxHtmlEditorModule } from "devextreme-angular";
import { TipAttributeDirectivesModule } from "../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { TipInfoDrilldownModule } from "../../../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { TipDateFieldModule } from "../../../../tipBasicComponents/tip-date-field/tip-date-field.module";
import { TipAttachmentBarModule } from "../../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        TipInfoDrilldownModule,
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