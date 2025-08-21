import { CommonModule } from "@angular/common";
import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { TipConditionFormatComponent } from "./tip-condition-format.component";
import { TipConditionFormatListModule } from "./tip-condition-format-list/tip-condition-format-list.module";
import { TipConditionFormatDetailModule } from "./tip-condition-format-detail/tip-condition-format-detail.module";

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        TipConditionFormatListModule,
        TipConditionFormatDetailModule
    ],
    declarations: [TipConditionFormatComponent],
    exports: [
        TipConditionFormatComponent
    ],})
class TipConditionFormatModule { }

export { TipConditionFormatModule };