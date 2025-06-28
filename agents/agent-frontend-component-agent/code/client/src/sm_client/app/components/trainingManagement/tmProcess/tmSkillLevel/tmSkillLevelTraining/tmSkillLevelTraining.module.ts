import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { GenericCodeMaintenanceFormViewModule } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { tmSkillLevelTrainingState } from './tmSkillLevelTraining.state';
import { CommonModule } from '@angular/common';
import { DxCheckBoxModule, DxHtmlEditorModule, DxTextBoxModule } from 'devextreme-angular';
import { TipAttachmentBarModule } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module';
import { TmSkillLevelTraining } from './tmSkillLevelTraining.component';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { SkillLevelFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/skillLevelFindForm/skillLevelFindForm.module';
import { SkillClassificationFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/skillClassificationFindForm/skillClassificationFindForm.module';
import { TrainingTypeFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/trainingTypeFindForm/trainingTypeFindForm.module';
import { CourseTemplateFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/courseTemplateFindForm/courseTemplateFindForm.module';

@NgModule({
  imports: [
    FormsModule,
		TipTrimSpaceModule,
    CommonModule,
    TipAttributeDirectivesModule,
    DxTextBoxModule,
    DxHtmlEditorModule,
    DxCheckBoxModule,
    TipAttachmentBarModule,
    GenericCodeMaintenanceFormViewModule,
    GridModule,
    SkillLevelFindFormModule,
    SkillClassificationFindFormModule,
    TrainingTypeFindFormModule,
    CourseTemplateFindFormModule,
    UIRouterModule.forChild({
      states: [
        tmSkillLevelTrainingState
      ]
    }),
  ],
  declarations: [TmSkillLevelTraining]
})
class TmSkillLevelTrainingModule { }

export { TmSkillLevelTrainingModule };
