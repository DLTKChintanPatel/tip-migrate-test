import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { TipConditionFormatListComponent } from "./tip-condition-format-list.component";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        TipAttributeDirectivesModule
    ],
    declarations: [TipConditionFormatListComponent],
    exports: [
        TipConditionFormatListComponent
    ],
})
class TipConditionFormatListModule { }

export { TipConditionFormatListModule };