import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { TipPopupUiElements } from "./tip-popup-ui-elements.component";
import { DxHtmlEditorModule } from "devextreme-angular";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DxHtmlEditorModule,
    ],
    declarations: [ TipPopupUiElements ],
    exports: [
        TipPopupUiElements
    ]
})

export class TipPopupUiElementsModule {};