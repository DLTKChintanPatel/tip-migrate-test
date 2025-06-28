import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { DxCheckBoxModule } from "devextreme-angular";
import { SupplierRatingModuleComponent } from "./supplierRatingModule.component";

@NgModule({
    imports: [
        CommonModule,
        BrowserModule,
        FormsModule,
        DxCheckBoxModule,
    ],
    declarations: [
        SupplierRatingModuleComponent
    ],
    exports: [
        SupplierRatingModuleComponent
    ]
})

class SupplierRatingModuleModule { }
export {SupplierRatingModuleModule }