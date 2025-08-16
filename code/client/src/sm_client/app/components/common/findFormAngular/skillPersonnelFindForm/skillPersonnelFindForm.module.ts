import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";

import { FindFormModule } from "../genericFindForm/findForm.module";
import { FindFormButtonRowModule } from "../genericFindForm/findFormButtonRow/findFormButtonRow.module";
import { SkillPersonnelFindFormComponent } from "./skillPersonnelFindForm.component";
import { FindFormGridModule } from "../genericFindForm/findFormGrid/findFormGrid.module";

@NgModule({
    imports: [
        FormsModule,
        FindFormModule,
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