import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { DxCheckBoxModule } from "devextreme-angular";
import { DocumentManagementModuleComponent } from "./documentManagementModule.component";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule
    ],
    declarations: [
        DocumentManagementModuleComponent
    ],
    exports: [
        DocumentManagementModuleComponent
    ]
})

class DocumentManagementModule { }
export {DocumentManagementModule }