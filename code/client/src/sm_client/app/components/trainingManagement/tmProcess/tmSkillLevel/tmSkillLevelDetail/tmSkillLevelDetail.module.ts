import { FormsModule } from '@angular/forms';
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { TmSkillLevelDetail } from './tmSkillLevelDetail.component';
import { GenericCodeMaintenanceFormViewModule } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { CommonModule } from '@angular/common';
import { DxCheckBoxModule, DxHtmlEditorModule } from 'devextreme-angular';
import { TipAttachmentBarModule } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';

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
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        TmSkillLevelDetail
    ],
})
class TmSkillLevelDetailModule { }

export { TmSkillLevelDetailModule };
