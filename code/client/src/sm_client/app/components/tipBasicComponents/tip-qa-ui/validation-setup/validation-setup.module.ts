import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { ValidationSetupComponent  } from './validation-setup.component';

@NgModule({
    imports: [
        FormsModule,
        CommonModule
    ],
    declarations: [ValidationSetupComponent],
    exports: [
        ValidationSetupComponent
    ],
})
class ValidationSetupModule { }

export { ValidationSetupModule };