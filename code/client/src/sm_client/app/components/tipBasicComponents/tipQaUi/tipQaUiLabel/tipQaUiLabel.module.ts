import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { AutoGrowableTextBoxModule } from "../autoGrowableTextBox/autoGrowableTextBox.module";
import { TipQaUiLabelComponent } from "./tipQaUiLabel.component";

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        AutoGrowableTextBoxModule
    ],
    declarations: [TipQaUiLabelComponent],
    exports: [
        TipQaUiLabelComponent
    ]
})
class TipQaUiLabelModule { }

export { TipQaUiLabelModule };