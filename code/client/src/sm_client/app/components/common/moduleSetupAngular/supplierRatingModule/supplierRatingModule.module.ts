import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { DxCheckBoxModule } from "devextreme-angular";
import { SupplierRatingModuleComponent } from "./supplierRatingModule.component";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule
    ],
    declarations: [
        SupplierRatingModuleComponent
    ],
    exports: [
        SupplierRatingModuleComponent
    ]
})

class SupplierRatingModule { }
export {SupplierRatingModule }