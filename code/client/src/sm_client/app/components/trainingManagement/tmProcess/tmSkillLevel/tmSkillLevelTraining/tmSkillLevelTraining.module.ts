import { FormsModule } from '@angular/forms';
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { GenericCodeMaintenanceFormViewModule } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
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
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        TmSkillLevelTraining
    ],
})
class TmSkillLevelTrainingModule { }

export { TmSkillLevelTrainingModule };
