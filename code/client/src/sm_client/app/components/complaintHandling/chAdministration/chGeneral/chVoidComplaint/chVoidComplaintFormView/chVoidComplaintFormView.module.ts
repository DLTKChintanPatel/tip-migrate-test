import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { chVoidComplaintFormViewState } from './chVoidComplaintFormView.state';
import { ChVoidComplaintFormView } from './chVoidComplaintFormView.component';
import { TipAttributeDirectivesModule } from '../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { TipAttachmentBarModule } from '../../../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module';
import { CommonModule } from '@angular/common';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
    TipAttachmentBarModule,
    GenericCodeMaintenanceFormViewModule,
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
