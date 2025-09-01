import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule  } from "@angular/core";
import { CommonModule } from '@angular/common';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { AssetRepairFormView } from './assetRepairFormView.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { DxCheckBoxModule } from 'devextreme-angular';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { WorkOrderFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.module';
import { AssetNumberFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module';
import { PoNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/poNumberFindForm/poNumberFindForm.module";
import { CategoryCodeFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/categoryCodeFindForm/categoryCodeFindForm.module';
import { DxHtmlEditorModule } from 'devextreme-angular';
import { TipAttachmentBarModule } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module';
import { LinkedNcCreationPromptModule } from "../../../tipProcessComponents/linkedNcCreationPrompt/linkedNcCreationPrompt.module";
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        LoginIdFindFormModule,
        WorkOrderFindFormModule,
        AssetNumberFindFormModule,
        PoNumberFindFormModule,
        CategoryCodeFindFormModule,
        TipAttachmentBarModule,
        DxHtmlEditorModule,
        DxCheckBoxModule,
        TipAttributeDirectivesModule,
        GenericCodeMaintenanceFormViewModule,
        LinkedNcCreationPromptModule,
        TipDateFieldModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])  // Modal component - no routing needed,
        AssetRepairFormView
    ],
})
class AssetRepairFormViewModule { }

export { AssetRepairFormViewModule };