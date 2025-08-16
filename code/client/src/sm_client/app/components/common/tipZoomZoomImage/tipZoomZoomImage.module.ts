import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { TipZoomZoomImageComponent } from "./tipZoomZoomImage.component";

@NgModule({
    imports: [
        CommonModule,
        FormsModule
    ],
    declarations: [TipZoomZoomImageComponent],
    exports: [
        TipZoomZoomImageComponent
    ]
})
class TipZoomZoomImageModule { }

export { TipZoomZoomImageModule };