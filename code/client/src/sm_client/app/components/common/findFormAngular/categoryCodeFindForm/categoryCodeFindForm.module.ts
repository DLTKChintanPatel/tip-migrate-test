import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { FindFormModule } from "../findForm/findForm.module";
import { FindFormButtonRowModule } from "../findForm/findFormButtonRow/findFormButtonRow.module";
import { CategoryCodeFindFormComponent } from "./categoryCodeFindForm.component";
import { DxCheckBoxModule } from 'devextreme-angular';
import { FindFormGridModule } from "../findForm/findFormGrid/findFormGrid.module";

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
        CategoryCodeFindFormComponent
    ],
    exports: [
        CategoryCodeFindFormComponent
    ]
})
class CategoryCodeFindFormModule { }

export { CategoryCodeFindFormModule };