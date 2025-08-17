import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { DxCheckBoxModule } from "devextreme-angular";
import { GageAndToolModuleComponent } from "./gageAndToolModule.component";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule
    ],
    declarations: [
        GageAndToolModuleComponent
    ],
    exports: [
        GageAndToolModuleComponent
    ]
})

class GageAndToolModule { }
export {GageAndToolModule}