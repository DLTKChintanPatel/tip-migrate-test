import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { DxHtmlEditorModule, DxTextBoxModule } from "devextreme-angular";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { StandardTextFindFormModule } from "src/sm_client/app/components/common/findFormAngular/standardTextFindForm/standardTextFindForm.module";
import { CommonCriteriaFindFormModule } from "src/sm_client/app/components/common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.module";
import { AssetNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import { TipSkillLevelOverrideModule } from "src/sm_client/app/components/common/tipSkillLevelOverride/tipSkillLevelOverride.module";
import { TipSkillValidationModule } from "src/sm_client/app/components/common/tipSkillValidation/tipSkillValidation.module";
import { TipAuditTrailModule } from "../../tipProcessComponents/tip-audit-trail/tip-audit-trail.module";
import { CritAssetUsageEntryModule } from "src/sm_client/app/components/common/findFormAngular/critAssetUsageEntry/critAssetUsageEntry.module";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        GridModule,
        DxTextBoxModule,
        DxHtmlEditorModule,
        TipAttributeDirectivesModule,
        TipAttachmentBarModule,
        StandardTextFindFormModule,
        CommonCriteriaFindFormModule,
        AssetNumberFindFormModule,
        TipSkillValidationModule,
        TipSkillLevelOverrideModule,
        TipAuditTrailModule,
        CritAssetUsageEntryModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./gtProcessToolCriteria').then(m => m., )
  }
]),
        GtProcessToolCriteria
    ],
})
class GtProcessToolCriteriaModule { }

export { GtProcessToolCriteriaModule };
