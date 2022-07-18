import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { dmVoidDocumentFormViewState } from './dmVoidDocumentFormView.state';
import { DmVoidDocumentFormView } from './dmVoidDocumentFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { TipInfoDrilldownModule } from '../../../common/tipInfoDrilldown/tipInfoDrilldown.module';
import { TipAttachmentBarModule } from '../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module';

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    TipAttachmentBarModule,
    TipInfoDrilldownModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        dmVoidDocumentFormViewState
      ]
    }),
  ],
  declarations: [DmVoidDocumentFormView]
})
class DmVoidDocumentFormViewModule { }

export { DmVoidDocumentFormViewModule };
