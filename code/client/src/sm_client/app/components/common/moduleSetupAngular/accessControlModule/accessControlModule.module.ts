import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { DxCheckBoxModule } from "devextreme-angular";
import { MenuItemAccessDetailsModule } from "../../../accessControl/menuItemAccessAngular/menuItemAccessDetails/menuItemAccessDetails.module";
import { AccessControlModuleComponent } from "./accessControlModule.component";

@NgModule({
    imports: [
        CommonModule,
        BrowserModule,
        FormsModule,
        DxCheckBoxModule
    ],
    declarations: [
        AccessControlModuleComponent
    ],
    exports: [
        AccessControlModuleComponent
    ]
})


class AccessControlModuleModule { }
export {AccessControlModuleModule }