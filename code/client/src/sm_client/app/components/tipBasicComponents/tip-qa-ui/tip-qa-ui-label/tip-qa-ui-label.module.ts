import { CommonModule } from "@angular/common";
import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { AutoGrowableTextBoxModule } from "../auto-growable-text-box/auto-growable-text-box.module";
import { TipQaUiLabelComponent  } from './tip-qa-ui-label.component';

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        AutoGrowableTextBoxModule
    ],
    declarations: [TipQaUiLabelComponent],
    exports: [
        TipQaUiLabelComponent
    ],})
class TipQaUiLabelModule { }

export { TipQaUiLabelModule };