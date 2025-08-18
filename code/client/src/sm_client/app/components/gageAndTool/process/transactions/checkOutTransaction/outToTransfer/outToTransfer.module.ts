import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { DxHtmlEditorModule } from "devextreme-angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { TipTreeListModule } from "src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.module";
import { OutToTransferComponent } from "./outToTransfer.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { outToTransferState } from ...;
import { TipDateFieldModule } from "../../../../../tipBasicComponents/tip-date-field/tip-date-field.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTreeListModule,
        TipAttributeDirectivesModule,
        DxHtmlEditorModule,
        TipDateFieldModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
    ],
    declarations: [OutToTransferComponent]
})

