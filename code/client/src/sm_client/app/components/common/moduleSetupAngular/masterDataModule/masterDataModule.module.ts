import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { DxCheckBoxModule } from "devextreme-angular";
import { MasterDataModuleComponent } from "./masterDataModule.component";

@NgModule({
    imports: [
        CommonModule,
        BrowserModule,
        FormsModule,
        DxCheckBoxModule
    ],
    declarations: [
        MasterDataModuleComponent
    ],
    exports: [
        MasterDataModuleComponent
    ]
})


class MasterDataModuleModule { }
export {MasterDataModuleModule }