import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { caVoidFormViewState } from ...;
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
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [CaVoidFormView]
})
class CaVoidFormViewModule { }

export { CaVoidFormViewModule };
