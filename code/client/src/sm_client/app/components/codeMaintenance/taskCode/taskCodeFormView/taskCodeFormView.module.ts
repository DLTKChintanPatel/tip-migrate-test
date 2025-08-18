import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { TaskCodeFormViewState } from ...;
import { TaskCodeFormView } from './taskCodeFormView.component';
import { DxCheckBoxModule, DxHtmlEditorModule } from 'devextreme-angular';
import { CommonModule } from '@angular/common'; 
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { SkillLevelFindFormModule } from "../../../common/findFormAngular/skillLevelFindForm/skillLevelFindForm.module";
import { TipAttachmentBarModule } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";


@NgModule({
  imports: [
    FormsModule,
		TipTrimSpaceModule,
    DxCheckBoxModule,
    CommonModule,
    SkillLevelFindFormModule,
    TipAttributeDirectivesModule,
    TipAttachmentBarModule,
    DxHtmlEditorModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [TaskCodeFormView]
})
class TaskCodeFormViewModule { }

export { TaskCodeFormViewModule };