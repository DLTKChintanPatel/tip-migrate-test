import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { FindFormModule } from "../findForm/findForm.module";
import { FindFormButtonRowModule } from "../findForm/findFormButtonRow/findFormButtonRow.module";
import { DxCheckBoxModule } from 'devextreme-angular';
import { CaCodeFindFormComponent } from "./caCodeFindForm.component";
import { FindFormGridModule } from "../findForm/findFormGrid/findFormGrid.module";

@NgModule({
    imports: [
        FormsModule,
        FindFormModule,
        BrowserModule,
        DxCheckBoxModule,
        FindFormButtonRowModule,
        FindFormGridModule,
    ],
    declarations: [
        CaCodeFindFormComponent
    ],
    exports: [
        CaCodeFindFormComponent
    ]
})
class CaCodeFindFormModule { }

export { CaCodeFindFormModule };