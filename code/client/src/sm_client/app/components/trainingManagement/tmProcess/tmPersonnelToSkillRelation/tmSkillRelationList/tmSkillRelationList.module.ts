import { CommonModule } from "@angular/common";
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

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipAttachmentBarModule,
        DxHtmlEditorModule,
        TipAttributeDirectivesModule,
        GridModule,
        DxTextBoxModule,
        UIRouterModule.forChild({
            states: [tmSkillRelationListState]
        }),
        SkillLevelFindFormModule,
    ],
    declarations: [TmSkillRelationListComponent]
})

class TmSkillRelationListModule {};
export { TmSkillRelationListModule }