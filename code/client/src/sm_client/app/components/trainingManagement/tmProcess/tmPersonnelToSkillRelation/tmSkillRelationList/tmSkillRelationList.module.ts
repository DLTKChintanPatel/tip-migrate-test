import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from '../../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { FormsModule } from "@angular/forms";
import { tmSkillRelationListState } from "./tmSkillRelationList.state";
import { TmSkillRelationListComponent } from "./tmSkillRelationList.component";
import { TipAttachmentBarModule } from "../../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { DxHtmlEditorModule, DxTextBoxModule } from "devextreme-angular";
import { TipAttributeDirectivesModule } from "../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { SkillLevelFindFormModule } from "../../../../common/findFormAngular/skillLevelFindForm/skillLevelFindForm.module";
import { GridModule } from "../../../../tipBasicComponents/grid/grid.module";
import { TipDateFieldModule } from "../../../../tipBasicComponents/tip-date-field/tip-date-field.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        TipAttachmentBarModule,
        DxHtmlEditorModule,
        TipAttributeDirectivesModule,
        GridModule,
        DxTextBoxModule,
        TipDateFieldModule,
        UIRouterModule.forChild({
            states: [tmSkillRelationListState]
        }),
        SkillLevelFindFormModule,
    ],
    declarations: [TmSkillRelationListComponent]
})

class TmSkillRelationListModule {};
export { TmSkillRelationListModule }