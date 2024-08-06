import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { TipPopupComponent } from "./tip-popup.component";
import { DxHtmlEditorModule } from "devextreme-angular";



@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DxHtmlEditorModule,
    ],
    declarations: [ TipPopupComponent ],
    exports: [
        TipPopupComponent
    ]
})

export class TipPopupModule {};