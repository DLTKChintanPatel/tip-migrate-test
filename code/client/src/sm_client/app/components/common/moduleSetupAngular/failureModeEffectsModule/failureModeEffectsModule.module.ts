import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { DxCheckBoxModule } from "devextreme-angular";
import { FailureModeEffectsModuleComponent } from "./failureModeEffectsModule.component";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule
    ],
    declarations: [
        FailureModeEffectsModuleComponent
    ],
    exports: [
        FailureModeEffectsModuleComponent
    ]
})

class FailureModeEffectsModule { }
export {FailureModeEffectsModule }