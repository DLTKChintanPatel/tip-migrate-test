import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { TipZoomMemoFormComponent } from "./tipZoomMemoForm.component";
import { DxHtmlEditorModule } from 'devextreme-angular';

@NgModule({
    imports: [
        CommonModule,
        BrowserModule,
        FormsModule,
        DxHtmlEditorModule
    ],
    declarations: [TipZoomMemoFormComponent],
    exports: [
        TipZoomMemoFormComponent
    ],
})
class TipZoomMemoFormModule { }

export { TipZoomMemoFormModule };