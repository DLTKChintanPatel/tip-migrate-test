import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { sfeTcManageIndentureConfigState } from "./sfeTcManageIndentureConfig.state";
import {TipAttachmentBarModule} from "../../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import {TipQaUiModule} from "../../../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        TipAttachmentBarModule,
        TipQaUiModule,
        UIRouterModule.forChild({
          states: [
              sfeTcManageIndentureConfigState
          ]
        }),
    ],
})
export class SfeTcManageIndentureConfigModule {}