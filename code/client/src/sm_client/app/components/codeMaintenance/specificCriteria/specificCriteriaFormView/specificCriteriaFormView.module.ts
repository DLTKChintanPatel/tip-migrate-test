import { FormsModule } from '@angular/forms';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { SpecificCriteriaFormView } from './specificCriteriaFormView.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { DxCheckBoxModule, DxHtmlEditorModule } from 'devextreme-angular';
import { CommonModule } from '@angular/common';
import { TipAttachmentBarModule } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module';
import { GenericCodeMaintenanceFormViewModule } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { AssetNumberFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module';
import { AssetFamilyFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/assetFamilyFindForm/assetFamilyFindForm.module';
import { TipInfoDrilldownModule } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.module';
import { PartNumberFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.module';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

@NgModule({
    imports: [
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        GenericCodeMaintenanceFormViewModule,
        DxCheckBoxModule,
        CommonModule,
        TipAttachmentBarModule,
        DxHtmlEditorModule,
        GridModule,
        AssetNumberFindFormModule,
        AssetFamilyFindFormModule,
        PartNumberFindFormModule,
        TipInfoDrilldownModule,
        TipDateFieldModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])  // Modal component - no routing needed,
        SpecificCriteriaFormView
    ],
    exports: [
        SpecificCriteriaFormView
    ],
})
class SpecificCriteriaFormViewModule { }

export { SpecificCriteriaFormViewModule };
