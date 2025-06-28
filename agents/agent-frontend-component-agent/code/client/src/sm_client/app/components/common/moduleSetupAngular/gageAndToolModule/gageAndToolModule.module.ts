import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { DxCheckBoxModule } from "devextreme-angular";
import { GageAndToolModuleComponent } from "./gageAndToolModule.component";

@NgModule({
    imports: [
        CommonModule,
        BrowserModule,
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

class GageAndToolModuleModule { }
export {GageAndToolModuleModule}