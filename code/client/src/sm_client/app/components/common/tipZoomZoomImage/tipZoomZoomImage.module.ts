import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { TipZoomZoomImageComponent  } from './tipZoomZoomImage.component';

@NgModule({
    imports: [
        CommonModule,
        BrowserModule,
        FormsModule
    ],
    declarations: [TipZoomZoomImageComponent],
    exports: [
        TipZoomZoomImageComponent
    ],
})
class TipZoomZoomImageModule { }

export { TipZoomZoomImageModule };