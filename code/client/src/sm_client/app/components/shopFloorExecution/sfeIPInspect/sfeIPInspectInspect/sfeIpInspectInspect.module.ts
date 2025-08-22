import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

// MIGRATION: Replacing UI-Router with Angular Router
// 
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { RouterModule } from "@angular/router";
import {TipInfoDrilldownModule} from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.module";
import {TipAttributeDirectivesModule} from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import {TipSkillLevelOverrideModule} from "src/sm_client/app/components/common/tipSkillLevelOverride/tipSkillLevelOverride.module";
import {AssetNumberFindFormModule} from "src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import {TipSkillValidationModule} from "src/sm_client/app/components/common/tipSkillValidation/tipSkillValidation.module";
import {MemoTextFindFormModule} from "src/sm_client/app/components/common/findFormAngular/memoTextFindForm/memoTextFindForm.module";
import {CommonCriteriaFindFormModule} from "src/sm_client/app/components/common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.module";
import {TipAttachmentBarModule} from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import {GridModule} from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import {DxHtmlEditorModule} from "devextreme-angular";
import { CritRecMeasurementPopUpModule } from "src/sm_client/app/components/common/critRecMeasurementsPopUp/critRecMeasurementsPopUp.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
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
        CritRecMeasurementPopUpModule
    ],
})
class SfeIpInspectInspectModule { }

export { SfeIpInspectInspectModule };
