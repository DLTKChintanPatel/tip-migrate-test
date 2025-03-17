import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { amCommonCriteriaFormViewState } from './amCommonCriteriaFormView.state';
import { AmCommonCriteriaFormView } from './amCommonCriteriaFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { DxHtmlEditorModule } from 'devextreme-angular';
import { TipAttachmentBarModule } from '../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module';
import { CommonModule } from '@angular/common';
import { GridModule } from '../../../tipBasicComponents/grid/grid.module';


@NgModule({
  imports: [
    FormsModule,
		TipTrimSpaceModule,
    CommonModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    TipAttachmentBarModule,
    DxHtmlEditorModule,
    GridModule,
    UIRouterModule.forChild({
      states: [
        amCommonCriteriaFormViewState
      ]
    }),
  ],
  declarations: [AmCommonCriteriaFormView]
})
class AmCommonCriteriaFormViewModule { }

export { AmCommonCriteriaFormViewModule };
