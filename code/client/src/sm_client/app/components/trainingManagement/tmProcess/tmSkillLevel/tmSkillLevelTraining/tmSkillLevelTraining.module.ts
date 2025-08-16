import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from '../../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { GenericCodeMaintenanceFormViewModule } from '../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module';
import { TipAttributeDirectivesModule } from '../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { tmSkillLevelTrainingState } from './tmSkillLevelTraining.state';
import { CommonModule } from '@angular/common';
import { DxCheckBoxModule, DxHtmlEditorModule, DxTextBoxModule } from 'devextreme-angular';
import { TipAttachmentBarModule } from '../../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module';
import { TmSkillLevelTraining } from './tmSkillLevelTraining.component';
import { GridModule } from '../../../../tipBasicComponents/grid/grid.module';
import { SkillLevelFindFormModule } from '../../../../common/findFormAngular/skillLevelFindForm/skillLevelFindForm.module';
import { SkillClassificationFindFormModule } from '../../../../common/findFormAngular/skillClassificationFindForm/skillClassificationFindForm.module';
import { TrainingTypeFindFormModule } from '../../../../common/findFormAngular/trainingTypeFindForm/trainingTypeFindForm.module';
import { CourseTemplateFindFormModule } from '../../../../common/findFormAngular/courseTemplateFindForm/courseTemplateFindForm.module';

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
