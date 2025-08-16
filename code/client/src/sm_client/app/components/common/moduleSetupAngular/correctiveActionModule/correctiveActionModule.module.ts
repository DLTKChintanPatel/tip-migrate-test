import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { DxCheckBoxModule } from "devextreme-angular";
import { CorrectiveActionModuleComponent } from "./correctiveActionModule.component";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule
    ],
    declarations: [
        CorrectiveActionModuleComponent
    ],
    exports: [
        CorrectiveActionModuleComponent
    ]
})

class CorrectiveActionModule { }
export {CorrectiveActionModule }