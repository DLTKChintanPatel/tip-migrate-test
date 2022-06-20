import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { FindFormModule } from "../findForm/findForm.module";
import { FindFormButtonRowModule } from "../findForm/findFormButtonRow/findFormButtonRow.module";
import { WarehouseFindFormComponent } from "./warehouseFindForm.component";
import { FindFormGridModule } from "../findForm/findFormGrid/findFormGrid.module";
import { DxCheckBoxModule } from 'devextreme-angular';

@NgModule({
    imports: [
        FormsModule,
        FindFormModule,
        BrowserModule,
        FindFormButtonRowModule,
        FindFormGridModule,
        DxCheckBoxModule
    ],
    declarations: [
        WarehouseFindFormComponent
    ],
    exports: [
        WarehouseFindFormComponent
    ]
})
class WarehouseFindFormModule { }

export { WarehouseFindFormModule };