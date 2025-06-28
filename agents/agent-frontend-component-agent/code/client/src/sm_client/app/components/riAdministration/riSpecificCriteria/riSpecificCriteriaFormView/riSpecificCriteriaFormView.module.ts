import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { riSpecificCriteriaFormViewState } from './riSpecificCriteriaFormView.state';
import { RiSpecificCriteriaFormView } from './riSpecificCriteriaFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { DxCheckBoxModule, DxHtmlEditorModule } from 'devextreme-angular';
import { CommonModule } from '@angular/common';
import { TipAttachmentBarModule } from '../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module';
import { GenericCodeMaintenanceFormViewModule } from '../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module';
import { GridModule } from '../../../tipBasicComponents/grid/grid.module';
import { AssetNumberFindFormModule } from '../../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module';
import { AssetFamilyFindFormModule } from '../../../common/findFormAngular/assetFamilyFindForm/assetFamilyFindForm.module';
import { TipInfoDrilldownModule } from '../../../common/tipInfoDrilldown/tipInfoDrilldown.module';
import { PartNumberFindFormModule } from '../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module';
import { TipDateFieldModule } from "../../../tipBasicComponents/tip-date-field/tip-date-field.module";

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
    UIRouterModule.forChild({
      states: [
        riSpecificCriteriaFormViewState
      ]
    }),
  ],
  declarations: [RiSpecificCriteriaFormView],
  exports: [
    RiSpecificCriteriaFormView
  ]
})
class RiSpecificCriteriaFormViewModule { }

export { RiSpecificCriteriaFormViewModule };
