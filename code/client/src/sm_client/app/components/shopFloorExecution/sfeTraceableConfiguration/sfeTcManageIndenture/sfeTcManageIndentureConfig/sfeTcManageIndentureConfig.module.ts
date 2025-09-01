import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { RouterModule } from "@angular/router";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// // MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import {TipAttachmentBarModule} from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import {TipQaUiModule} from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.module';

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        TipAttachmentBarModule,
        TipQaUiModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])  // No component found
    ]
})
export class SfeTcManageIndentureConfigModule {}
