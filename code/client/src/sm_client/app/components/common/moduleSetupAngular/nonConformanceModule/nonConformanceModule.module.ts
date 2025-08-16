import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { DxCheckBoxModule } from "devextreme-angular";
import { NonConformanceModuleComponent } from "./nonConformanceModule.component";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule
    ],
    declarations: [
        NonConformanceModuleComponent
    ],
    exports: [
        NonConformanceModuleComponent
    ]
})

class NonConformanceModule { }
export {NonConformanceModule }