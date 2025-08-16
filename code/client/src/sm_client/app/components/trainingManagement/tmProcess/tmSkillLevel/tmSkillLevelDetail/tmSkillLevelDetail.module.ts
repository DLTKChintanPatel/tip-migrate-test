import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from '../../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { TmSkillLevelDetail } from './tmSkillLevelDetail.component';
import { GenericCodeMaintenanceFormViewModule } from '../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module';
import { TipAttributeDirectivesModule } from '../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { tmSkillLevelDetailState } from './tmSkillLevelDetail.state';
import { CommonModule } from '@angular/common';
import { DxCheckBoxModule, DxHtmlEditorModule } from 'devextreme-angular';
import { TipAttachmentBarModule } from '../../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module';
import { GridModule } from '../../../../tipBasicComponents/grid/grid.module';

@NgModule({
  imports: [
    FormsModule,
		TipTrimSpaceModule,
    CommonModule,
    TipAttributeDirectivesModule,
    DxCheckBoxModule,
    DxHtmlEditorModule,
    TipAttachmentBarModule,
    GridModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        tmSkillLevelDetailState
      ]
    }),
  ],
  declarations: [TmSkillLevelDetail]
})
class TmSkillLevelDetailModule { }

export { TmSkillLevelDetailModule };
