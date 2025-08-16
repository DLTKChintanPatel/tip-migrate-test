import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { DxCheckBoxModule } from "devextreme-angular";
import { ComplaintHandlingModuleComponent } from "./complaintHandlingModule.component";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule
    ],
    declarations: [
        ComplaintHandlingModuleComponent
    ],
    exports: [
        ComplaintHandlingModuleComponent
    ]
})

class ComplaintHandlingModule { }
export {ComplaintHandlingModule }