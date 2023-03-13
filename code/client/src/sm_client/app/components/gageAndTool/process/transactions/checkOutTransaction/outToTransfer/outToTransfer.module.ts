import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxHtmlEditorModule } from "devextreme-angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { TipTreeListModule } from "src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.module";
import { OutToTransferComponent } from "./outToTransfer.component";
import { outToTransferState } from "./outToTransfer.state";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTreeListModule,
        TipAttributeDirectivesModule,
        DxHtmlEditorModule,
        UIRouterModule.forChild({
            states: [
                outToTransferState,
            ],
        }),

    ],
    declarations: [OutToTransferComponent]
})

export class OutToTransferModule {  }