import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { FindFormModule } from "../genericFindForm/findForm.module";
import { FindFormButtonRowModule } from "../genericFindForm/findFormButtonRow/findFormButtonRow.module";
import { FindFormGridModule } from "../genericFindForm/findFormGrid/findFormGrid.module";
import { CriticalityCodeFindFormComponent } from "./criticalityCodeFindForm.component";

@NgModule({
    imports: [
        FormsModule,
        FindFormModule,
        BrowserModule,
        FindFormButtonRowModule,
        FindFormGridModule
    ],
    declarations: [
        CriticalityCodeFindFormComponent
    ],
    exports: [
        CriticalityCodeFindFormComponent
    ]
})
class CriticalityCodeModule { }

export { CriticalityCodeModule };