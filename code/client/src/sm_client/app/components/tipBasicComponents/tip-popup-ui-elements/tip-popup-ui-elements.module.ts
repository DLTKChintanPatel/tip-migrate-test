import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { TipPopupUiElements } from "./tip-popup-ui-elements.component";
import { DxHtmlEditorModule } from "devextreme-angular";
import { TipQaUiLabelModule } from "../tip-qa-ui/tip-qa-ui-label/tip-qa-ui-label.module";
import { TipDateFieldModule } from "../tip-date-field/tip-date-field.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DxHtmlEditorModule,
        TipQaUiLabelModule,
        TipDateFieldModule
    ],
    declarations: [ TipPopupUiElements ],
    exports: [
        TipPopupUiElements
    ]
})

export class TipPopupUiElementsModule {};