import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { TipQaUiDropDownComponent } from "./tip-qa-ui-dropdown.component";

@NgModule({
    imports: [
        FormsModule,
        CommonModule
    ],
    declarations: [TipQaUiDropDownComponent],
    exports: [
        TipQaUiDropDownComponent
    ]
})
class TipQaUiDropDownModule { }

export { TipQaUiDropDownModule };