import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { DxCheckBoxModule } from "devextreme-angular";
import { ComplaintHandlingModuleComponent } from "./complaintHandlingModule.component";

@NgModule({
    imports: [
        CommonModule,
        BrowserModule,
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


class ComplaintHandlingModuleModule { }
export {ComplaintHandlingModuleModule }