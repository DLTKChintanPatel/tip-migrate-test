import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { DxHtmlEditorModule, DxTextBoxModule } from "devextreme-angular";
import { PartNumberFindFormModule } from "../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import {  TraceableBOMLowerRelComponent } from "./traceableBOMLowerRel.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { traceableBOMLowerRelState } from ...;

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        GridModule,
        DxTextBoxModule,
        PartNumberFindFormModule,
        TipAttachmentBarModule,
        DxHtmlEditorModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [TraceableBOMLowerRelComponent]
})

class TraceableBOMLowerRelModule {};

export { TraceableBOMLowerRelModule };