import { FormsModule } from '@angular/forms';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { CmVoidFormView } from './cmVoidFormView.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { CommonModule } from '@angular/common';
import { DxHtmlEditorModule } from 'devextreme-angular';
import { TipAttachmentBarModule } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module';
import { TipQaUiModule } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.module';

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
        RouterModule.forChild([])  // Modal component - no routing needed,
        CmVoidFormView
    ],
})
class CmVoidFormViewModule { }

export { CmVoidFormViewModule };
