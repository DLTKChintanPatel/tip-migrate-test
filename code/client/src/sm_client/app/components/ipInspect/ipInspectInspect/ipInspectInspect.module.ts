import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import {TipInfoDrilldownModule} from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.module";
import {TipAttributeDirectivesModule} from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
// MIGRATION: UI-Router state disabled during Angular Router migration
// 
// MIGRATION: State import disabled
// import {IpInspectInspectState} from [state file];
import {IpInspectInspect} from "./ipInspectInspect.component";
import {TipSkillLevelOverrideModule} from "src/sm_client/app/components/common/tipSkillLevelOverride/tipSkillLevelOverride.module";
import {AssetNumberFindFormModule} from "src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import {TipSkillValidationModule} from "src/sm_client/app/components/common/tipSkillValidation/tipSkillValidation.module";
import {MemoTextFindFormModule} from "src/sm_client/app/components/common/findFormAngular/memoTextFindForm/memoTextFindForm.module";
import {CommonCriteriaFindFormModule} from "src/sm_client/app/components/common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.module";
import {TipAttachmentBarModule} from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import {GridModule} from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import {DxHtmlEditorModule} from "devextreme-angular";
import {IpInspectInspectService} from "./ipInspectInspect.service";
import { CritRecMeasurementPopUpModule } from "src/sm_client/app/components/common/critRecMeasurementsPopUp/critRecMeasurementsPopUp.module";
import { CritAssetUsageEntryModule } from "src/sm_client/app/components/common/findFormAngular/critAssetUsageEntry/critAssetUsageEntry.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        TipSkillLevelOverrideModule, AssetNumberFindFormModule,
        TipSkillValidationModule,
        TipInfoDrilldownModule,
        MemoTextFindFormModule,
        CommonCriteriaFindFormModule,
        TipAttachmentBarModule,
        GridModule,
        DxHtmlEditorModule,
        CritRecMeasurementPopUpModule,
        CritAssetUsageEntryModule,
        IpInspectInspect
    ],
    providers: [IpInspectInspectService],
})
class IpInspectInspectModule { }

export { IpInspectInspectModule };
