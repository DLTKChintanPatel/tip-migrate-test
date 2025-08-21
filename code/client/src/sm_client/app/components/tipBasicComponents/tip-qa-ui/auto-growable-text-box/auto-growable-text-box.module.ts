import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { AutoGrowableTextBoxComponent  } from './auto-growable-text-box.component';

@NgModule({
    imports: [
        FormsModule,
        CommonModule
    ],
    declarations: [AutoGrowableTextBoxComponent],
    exports: [
        AutoGrowableTextBoxComponent
    ],
})
class AutoGrowableTextBoxModule { }

export { AutoGrowableTextBoxModule };