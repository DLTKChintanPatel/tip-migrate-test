import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { fmeVoidFormViewState } from './fmeVoidFormView.state';
import { FmeVoidFormView } from './fmeVoidFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { TipQaUiModule } from '../../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module';
import { CommonModule } from '@angular/common';
import { TipAttachmentBarModule } from '../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module';
import { DxHtmlEditorModule } from 'devextreme-angular';

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    TipQaUiModule,
    TipAttachmentBarModule,
    CommonModule,
    DxHtmlEditorModule,
    UIRouterModule.forChild({
      states: [
        fmeVoidFormViewState
      ]
    }),
  ],
  declarations: [FmeVoidFormView]
})
class FmeVoidFormViewModule { }

export { FmeVoidFormViewModule };
