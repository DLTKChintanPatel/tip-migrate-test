import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { mdTaskCodeFormViewState } from './mdTaskCodeFormView.state';
import { MdTaskCodeFormView } from './mdTaskCodeFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { DxCheckBoxModule } from 'devextreme-angular';
import { DxHtmlEditorModule } from 'devextreme-angular';
import { TipAttachmentBarModule } from '../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module';

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    DxCheckBoxModule,
    DxHtmlEditorModule,
    TipAttachmentBarModule,
    UIRouterModule.forChild({
      states: [
        mdTaskCodeFormViewState
      ]
    }),
  ],
  declarations: [MdTaskCodeFormView]
})
class MdTaskCodeFormViewModule { }

export { MdTaskCodeFormViewModule };
