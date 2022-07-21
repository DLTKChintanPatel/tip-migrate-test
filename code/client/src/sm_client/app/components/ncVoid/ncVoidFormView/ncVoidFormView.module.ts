import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { ncVoidFormViewState } from './ncVoidFormView.state';
import { NcVoidFormView } from './ncVoidFormView.component';
import { TipAttributeDirectivesModule } from '../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { TipQaUiModule } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { CommonModule } from '@angular/common';
import { DxHtmlEditorModule } from 'devextreme-angular';
import { TipAttachmentBarModule } from '../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module';

@NgModule({
  imports: [
    FormsModule,
    CommonModule,
    TipQaUiModule,
    DxHtmlEditorModule,
    TipAttributeDirectivesModule,
    TipAttachmentBarModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        ncVoidFormViewState
      ]
    }),
  ],
  declarations: [NcVoidFormView]
})
class NcVoidFormViewModule { }

export { NcVoidFormViewModule };
