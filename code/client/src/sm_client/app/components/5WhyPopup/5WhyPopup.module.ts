import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { Popup5WhyComponent } from "./5WhyPopup.component";
import { DxHtmlEditorModule } from "devextreme-angular";



@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DxHtmlEditorModule,
    ],
    declarations: [ Popup5WhyComponent ],
    exports: [
        Popup5WhyComponent
    ]
})

export class Popup5WhyModule {};