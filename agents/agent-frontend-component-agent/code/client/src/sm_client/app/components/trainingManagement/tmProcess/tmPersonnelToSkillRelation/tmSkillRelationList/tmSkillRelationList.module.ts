import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { FormsModule } from "@angular/forms";
import { tmSkillRelationListState } from "./tmSkillRelationList.state";
import { TmSkillRelationListComponent } from "./tmSkillRelationList.component";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { DxHtmlEditorModule, DxTextBoxModule } from "devextreme-angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { SkillLevelFindFormModule } from "src/sm_client/app/components/common/findFormAngular/skillLevelFindForm/skillLevelFindForm.module";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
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