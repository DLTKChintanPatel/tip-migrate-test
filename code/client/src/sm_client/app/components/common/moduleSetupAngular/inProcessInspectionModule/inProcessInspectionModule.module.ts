import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { DxCheckBoxModule } from "devextreme-angular";
import { InProcessInspectionModuleComponent } from "./inProcessInspectionModule.component";

@NgModule({
    imports: [
        CommonModule,
        BrowserModule,
        FormsModule,
        DxCheckBoxModule
    ],
    declarations: [
        InProcessInspectionModuleComponent
    ],
    exports: [
        InProcessInspectionModuleComponent
    ]
})


class InProcessInspectionModuleModule { }
export {InProcessInspectionModuleModule }