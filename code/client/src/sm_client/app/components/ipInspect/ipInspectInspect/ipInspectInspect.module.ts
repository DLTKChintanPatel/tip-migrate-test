import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import {TipInfoDrilldownModule} from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import {TipAttributeDirectivesModule} from "../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import {IpInspectInspectState} from "./ipInspectInspect.state";
import {IpInspectInspect} from "./ipInspectInspect.component";
import {TipSkillLevelOverrideModule} from "../../common/tipSkillLevelOverride/tipSkillLevelOverride.module";
import {AssetNumberFindFormModule} from "../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import {TipSkillValidationModule} from "../../common/tipSkillValidation/tipSkillValidation.module";
import {MemoTextFindFormModule} from "../../common/findFormAngular/memoTextFindForm/memoTextFindForm.module";
import {CommonCriteriaFindFormModule} from "../../common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.module";
import {TipAttachmentBarModule} from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import {GridModule} from "../../tipBasicComponents/grid/grid.module";
import {DxHtmlEditorModule} from "devextreme-angular";
import {IpInspectInspectService} from "./ipInspectInspect.service";
import { CritRecMeasurementPopUpModule } from "../../common/critRecMeasurementsPopUp/critRecMeasurementsPopUp.module";
import { CritAssetUsageEntryModule } from "../../common/findFormAngular/critAssetUsageEntry/critAssetUsageEntry.module";
import { TipZoomZoomImageModule } from "../../common/tipZoomZoomImage/tipZoomZoomImage.module";



@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                IpInspectInspectState
            ]
        }),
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
        CritAssetUsageEntryModule,
        TipZoomZoomImageModule
    ],
    providers: [IpInspectInspectService],
    declarations: [IpInspectInspect]
})
class IpInspectInspectModule { }

export { IpInspectInspectModule };
