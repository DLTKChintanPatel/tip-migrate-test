import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { FindFormModule } from "../genericFindForm/findForm.module";
import { FindFormButtonRowModule } from "../genericFindForm/findFormButtonRow/findFormButtonRow.module";
import { DispositionCodeFindFormComponent } from "./dispositionCodeFindForm.component";
import { FindFormGridModule } from "../genericFindForm/findFormGrid/findFormGrid.module";
import { DxCheckBoxModule } from "devextreme-angular";

@NgModule({
    imports: [
        FormsModule,
        FindFormModule,
        BrowserModule,
        FindFormButtonRowModule,
        FindFormGridModule,
        DxCheckBoxModule,
    ],
    declarations: [
        DispositionCodeFindFormComponent
    ],
    exports: [
        DispositionCodeFindFormComponent
    ]
})
class DispositionCodeFindFormModule { }

export { DispositionCodeFindFormModule };