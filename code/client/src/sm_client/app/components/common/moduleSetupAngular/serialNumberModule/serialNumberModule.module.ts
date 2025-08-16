import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { DxCheckBoxModule } from "devextreme-angular";
import { SerialNumberModuleComponent } from "./serialNumberModule.component";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule
    ],
    declarations: [
        SerialNumberModuleComponent
    ],
    exports: [
        SerialNumberModuleComponent
    ]
})

class SerialNumberModule { }
export {SerialNumberModule}