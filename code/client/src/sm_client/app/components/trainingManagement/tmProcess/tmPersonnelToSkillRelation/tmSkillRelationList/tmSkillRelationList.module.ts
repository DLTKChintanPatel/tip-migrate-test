import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { FormsModule } from "@angular/forms";
// MIGRATION: State files will be converted to Angular Router routes
// import { tmSkillRelationListState } from ...;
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
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        SkillLevelFindFormModule,
    ],
    declarations: [TmSkillRelationListComponent]
})

class TmSkillRelationListModule {};
export { TmSkillRelationListModule }