import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { CommonModule } from '@angular/common';
import { UIRouterModule } from "@uirouter/angular";
import { assetRepairFormViewState } from './assetRepairFormView.state';
import { AssetRepairFormView } from './assetRepairFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { DxCheckBoxModule } from 'devextreme-angular';
import { LoginIdFindFormModule } from '../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { WorkOrderFindFormModule } from '../../../common/findFormAngular/workOrderFindForm/workOrderFindForm.module';
import { AssetNumberFindFormModule } from '../../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module';
import { PoNumberFindFormModule } from "../../../common/findFormAngular/poNumberFindForm/poNumberFindForm.module";
import { CategoryCodeFindFormModule } from '../../../common/findFormAngular/categoryCodeFindForm/categoryCodeFindForm.module';
import { DxHtmlEditorModule } from 'devextreme-angular';
import { TipAttachmentBarModule } from '../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module';
import { LinkedNcCreationPromptModule } from "../../../tipProcessComponents/linkedNcCreationPrompt/linkedNcCreationPrompt.module";
import { TipDateFieldModule } from "../../../tipBasicComponents/tip-date-field/tip-date-field.module";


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
    UIRouterModule.forChild({
      states: [
        assetRepairFormViewState
      ]
    }),
  ],
  declarations: [AssetRepairFormView]
})
class AssetRepairFormViewModule { }

export { AssetRepairFormViewModule };