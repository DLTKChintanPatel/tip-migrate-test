import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { cmVoidFormViewState } from './cmVoidFormView.state';
import { CmVoidFormView } from './cmVoidFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { CommonModule } from '@angular/common';
import { DxHtmlEditorModule } from 'devextreme-angular';
import { TipAttachmentBarModule } from '../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module';
import { TipQaUiModule } from '../../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module';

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
        cmVoidFormViewState
      ]
    }),
  ],
  declarations: [CmVoidFormView]
})
class CmVoidFormViewModule { }

export { CmVoidFormViewModule };
