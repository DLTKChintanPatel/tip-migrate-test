import { FormsModule } from '@angular/forms';
import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { FmeVoidFormView } from './fmeVoidFormView.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { TipQaUiModule } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.module';
import { CommonModule } from '@angular/common';
import { TipAttachmentBarModule } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';

@NgModule({
    imports: [
        FormsModule,
        TipAttributeDirectivesModule,
        GenericCodeMaintenanceFormViewModule,
        TipQaUiModule,
        TipAttachmentBarModule,
        CommonModule,
        DxHtmlEditorModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        FmeVoidFormView
    ],
})
class FmeVoidFormViewModule { }

export { FmeVoidFormViewModule };
