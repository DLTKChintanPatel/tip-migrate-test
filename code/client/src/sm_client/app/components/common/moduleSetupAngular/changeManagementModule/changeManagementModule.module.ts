import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { DxCheckBoxModule } from "devextreme-angular";
import { ChangeManagementModuleComponent } from "./changeManagementModule.component";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule
    ],
    declarations: [
        ChangeManagementModuleComponent
    ],
    exports: [
        ChangeManagementModuleComponent
    ]
})

class ChangeManagementModule { }
export {ChangeManagementModule }