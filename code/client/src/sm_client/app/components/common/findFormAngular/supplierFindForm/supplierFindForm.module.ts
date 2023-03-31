import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { FindFormModule } from "../genericFindForm/findForm.module";
import { FindFormButtonRowModule } from "../genericFindForm/findFormButtonRow/findFormButtonRow.module";
import { SupplierFindFormComponent } from "./supplierFindForm.component";
import { DxCheckBoxModule } from 'devextreme-angular';
import { FindFormGridModule } from "../genericFindForm/findFormGrid/findFormGrid.module";

@NgModule({
    imports: [
        FormsModule,
        FindFormModule,
        BrowserModule,
        DxCheckBoxModule,
        FindFormButtonRowModule,
        FindFormGridModule
    ],
    declarations: [
        SupplierFindFormComponent
    ],
    exports: [
        SupplierFindFormComponent
    ]
})
class SupplierFindFormModule { }

export { SupplierFindFormModule };