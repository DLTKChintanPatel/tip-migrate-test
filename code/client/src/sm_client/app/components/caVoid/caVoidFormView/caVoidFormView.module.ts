import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { caVoidFormViewState } from './caVoidFormView.state';
import { CaVoidFormView } from './caVoidFormView.component';
import { TipAttributeDirectivesModule } from '../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module';
import { DxHtmlEditorModule } from 'devextreme-angular';
import { TipQaUiModule } from '../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module';
import { CommonModule } from '@angular/common';
import { TipAttachmentBarModule } from '../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipQaUiModule,
    DxHtmlEditorModule,
    TipAttachmentBarModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        caVoidFormViewState
      ]
    }),
  ],
  declarations: [CaVoidFormView]
})
class CaVoidFormViewModule { }

export { CaVoidFormViewModule };
