import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { FindFormModule } from "../genericFindForm/findForm.module";
import { FindFormButtonRowModule } from "../genericFindForm/findFormButtonRow/findFormButtonRow.module";
import { SkillPersonnelFindFormComponent } from "./skillPersonnelFindForm.component";
import { FindFormGridModule } from "../genericFindForm/findFormGrid/findFormGrid.module";

@NgModule({
    imports: [
        FormsModule,
        FindFormModule,
        BrowserModule,
        FindFormButtonRowModule,
        FindFormGridModule
    ],
    declarations: [
        SkillPersonnelFindFormComponent
    ],
    exports: [
        SkillPersonnelFindFormComponent
    ]
})
class SkillPersonnelFindFormModule { }

export { SkillPersonnelFindFormModule };