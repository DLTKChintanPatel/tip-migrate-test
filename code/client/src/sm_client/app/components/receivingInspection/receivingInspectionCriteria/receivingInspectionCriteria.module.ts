import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { RouterModule } from "@angular/router";
import {TipInfoDrilldownModule} from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import {TipAttributeDirectivesModule} from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
// MIGRATION: State import disabled
// import {ReceivingInspectionCriteriaState} from [state file];
import {ReceivingInspectionCriteria} from "./receivingInspectionCriteria.component";
import {TipSkillLevelOverrideModule} from "../../common/tipSkillLevelOverride/tipSkillLevelOverride.module";
import {AssetNumberFindFormModule} from "../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import {TipSkillValidationModule} from "../../common/tipSkillValidation/tipSkillValidation.module";
import {MemoTextFindFormModule} from "../../common/findFormAngular/memoTextFindForm/memoTextFindForm.module";
import {CommonCriteriaFindFormModule} from "../../common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.module";
import {TipAttachmentBarModule} from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import {GridModule} from "../../tipBasicComponents/grid/grid.module";
import {DxHtmlEditorModule} from "devextreme-angular";
import {ReceivingInspectionCriteriaService} from "./receivingInspectionCriteria.service";
import { CritRecMeasurementPopUpModule } from "../../common/critRecMeasurementsPopUp/critRecMeasurementsPopUp.module";
import { CritAssetUsageEntryModule } from "../../common/findFormAngular/critAssetUsageEntry/critAssetUsageEntry.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        TipSkillLevelOverrideModule,
        AssetNumberFindFormModule,
        TipSkillValidationModule,
        TipInfoDrilldownModule,
        MemoTextFindFormModule,
        CommonCriteriaFindFormModule,
        TipAttachmentBarModule,
        GridModule,
        DxHtmlEditorModule,
        CritRecMeasurementPopUpModule,
        CritAssetUsageEntryModule
    ],
    providers: [ReceivingInspectionCriteriaService],
    declarations: [ReceivingInspectionCriteria],})
class ReceivingInspectionCriteriaModule { }

export { ReceivingInspectionCriteriaModule };
