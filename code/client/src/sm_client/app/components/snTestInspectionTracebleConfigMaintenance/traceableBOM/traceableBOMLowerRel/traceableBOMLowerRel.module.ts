import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxHtmlEditorModule, DxTextBoxModule } from "devextreme-angular";
import { PartNumberFindFormModule } from "../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { TraceableBOMLowerRel } from "./traceableBOMLowerRel.component";
import { traceableBOMLowerRelState } from "./traceableBOMLowerRel.state";

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        GridModule,
        DxTextBoxModule,
        PartNumberFindFormModule,
        TipAttachmentBarModule,
        DxHtmlEditorModule,
        UIRouterModule.forChild({
            states: [
                traceableBOMLowerRelState
            ]
        }),
    ],
    declarations: [TraceableBOMLowerRel]
})

class TraceableBOMLowerRelModule {};

export { TraceableBOMLowerRelModule };