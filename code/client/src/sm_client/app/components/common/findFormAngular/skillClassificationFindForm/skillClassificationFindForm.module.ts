import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { FindFormModule } from "../findForm/findForm.module";
import { FindFormButtonRowModule } from "../findForm/findFormButtonRow/findFormButtonRow.module";
import { SkillClassificationFindFormComponent } from "./skillClassificationFindForm.component";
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
        SkillClassificationFindFormComponent
    ],
    exports: [
        SkillClassificationFindFormComponent
    ]
})
class SkillClassificationFindFormModule { }

export { SkillClassificationFindFormModule };