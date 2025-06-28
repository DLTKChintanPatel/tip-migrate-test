import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { chVoidComplaintFormViewState } from './chVoidComplaintFormView.state';
import { ChVoidComplaintFormView } from './chVoidComplaintFormView.component';
import { TipAttributeDirectivesModule } from '../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { TipAttachmentBarModule } from '../../../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module';
import { CommonModule } from '@angular/common';
import { TipDateFieldModule } from "../../../../../tipBasicComponents/tip-date-field/tip-date-field.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    TipAttachmentBarModule,
    GenericCodeMaintenanceFormViewModule,
    TipDateFieldModule,
    UIRouterModule.forChild({
      states: [
        chVoidComplaintFormViewState
      ]
    }),
  ],
  declarations: [ChVoidComplaintFormView]
})
class ChVoidComplaintFormViewModule { }

export { ChVoidComplaintFormViewModule };
