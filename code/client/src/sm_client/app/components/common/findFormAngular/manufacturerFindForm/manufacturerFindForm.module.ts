import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { FindFormModule } from "../findForm/findForm.module";
import { FindFormButtonRowModule } from "../findForm/findFormButtonRow/findFormButtonRow.module";
import { ManufacturerFindFormComponent } from "./manufacturerFindForm.component";
import { FindFormGridModule } from "../findForm/findFormGrid/findFormGrid.module";

@NgModule({
    imports: [
        FormsModule,
        FindFormModule,
        BrowserModule,
        FindFormButtonRowModule,
        FindFormGridModule
    ],
    declarations: [
        ManufacturerFindFormComponent
    ],
    exports: [
        ManufacturerFindFormComponent
    ]
})
class ManufacturerFindFormModule { }

export { ManufacturerFindFormModule };