import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed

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
// MIGRATION: TipQaUiModule removed - using TipQaUiSignalComponent instead
// import {TipQaUiModule} from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import {TipQaUiSignalComponent} from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui-signal/tip-qa-ui.component";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        TipAttachmentBarModule, 
        TipQaUiSignalComponent,
        TcManageIndentureConfigComponent
    ],
})

class TcManageIndentureConfigModule{ }
export { TcManageIndentureConfigModule }