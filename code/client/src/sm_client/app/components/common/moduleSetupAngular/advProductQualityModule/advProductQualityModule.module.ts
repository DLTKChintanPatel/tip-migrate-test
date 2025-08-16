import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { DxCheckBoxModule } from "devextreme-angular";
import { AdvProductQualityModuleComponent } from "./advProductQualityModule.components";
@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule
    ],
    declarations: [
        AdvProductQualityModuleComponent
    ],
    exports: [
        AdvProductQualityModuleComponent
    ]
})

class AdvProductQualityModule { }
export {AdvProductQualityModule }