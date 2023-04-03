import {NgModule} from "@angular/core";
import {CommonModule} from "@angular/common";
import {FormsModule} from "@angular/forms";
import {UIRouterModule} from "@uirouter/angular";
import {TcManageIndentureConfigComponent} from "./tcManageIndentureConfig.component";
import {tcManageIndentureConfigState} from "./tcManageIndentureConfig.state";
import {TipAttachmentBarModule} from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import {TipQaUiModule} from "../../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        UIRouterModule.forChild({
            states: [
                tcManageIndentureConfigState
            ]
        }),
        TipAttachmentBarModule,
        TipQaUiModule,
    ],

    declarations: [ TcManageIndentureConfigComponent ],
    entryComponents: []
})

class TcManageIndentureConfigModule{ }
export { TcManageIndentureConfigModule }