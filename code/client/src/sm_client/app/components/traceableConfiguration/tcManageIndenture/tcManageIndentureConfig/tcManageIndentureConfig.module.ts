import {NgModule} from "@angular/core";
import { RouterModule } from "@angular/router";
import {CommonModule} from "@angular/common";
import {FormsModule} from "@angular/forms";
// MIGRATION: UI-Router import disabled during Angular Router migration
// import {UIRouterModule} from "@uirouter/angular";
import {TcManageIndentureConfigComponent} from "./tcManageIndentureConfig.component";
// MIGRATION: UI-Router state disabled during Angular Router migration
// import {tcManageIndentureConfigState} from "./tcManageIndentureConfig.state";
import {TipAttachmentBarModule} from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import {TipQaUiModule} from "../../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        TipAttachmentBarModule,TipQaUiModule,
    ],

    declarations: [ TcManageIndentureConfigComponent ],
    
})

class TcManageIndentureConfigModule{ }
export { TcManageIndentureConfigModule }