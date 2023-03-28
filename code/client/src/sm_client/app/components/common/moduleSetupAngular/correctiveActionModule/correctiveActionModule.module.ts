import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { DxCheckBoxModule } from "devextreme-angular";
import { CorrectiveActionModuleComponent } from "./correctiveActionModule.component";

@NgModule({
    imports: [
        CommonModule,
        BrowserModule,
        FormsModule,
        DxCheckBoxModule
    ],
    declarations: [
        CorrectiveActionModuleComponent
    ],
    exports: [
        CorrectiveActionModuleComponent
    ]
})


class CorrectiveActionModuleModule { }
export {CorrectiveActionModuleModule }