import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
import {CommonModule} from "@angular/common";
import {FormsModule} from "@angular/forms";
// MIGRATION: UI-Router import disabled during Angular Router migration
// 
import {TcManageIndentureConfigComponent} from "./tcManageIndentureConfig.component";
// MIGRATION: UI-Router state disabled during Angular Router migration
// 
// MIGRATION: State import disabled
// import {tcManageIndentureConfigState} from [state file];
import {TipAttachmentBarModule} from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import {TipQaUiModule} from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        TipAttachmentBarModule, TipQaUiModule,
        TcManageIndentureConfigComponent
    ],
})

class TcManageIndentureConfigModule{ }
export { TcManageIndentureConfigModule }