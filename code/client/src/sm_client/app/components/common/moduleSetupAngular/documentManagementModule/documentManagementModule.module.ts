import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { DxCheckBoxModule } from "devextreme-angular";
import { DocumentManagementModuleComponent } from "./documentManagementModule.component";

@NgModule({
    imports: [
        CommonModule,
        BrowserModule,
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


class DocumentManagementModuleModule { }
export {DocumentManagementModuleModule }