import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { FindFormModule } from "../findForm/findForm.module";
import { FindFormButtonRowModule } from "../findForm/findFormButtonRow/findFormButtonRow.module";
import { InspectionSkillLevelFindFormComponent } from "./inspectionSkillLevelFindForm.component";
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
        InspectionSkillLevelFindFormComponent
    ],
    exports: [
        InspectionSkillLevelFindFormComponent
    ]
})
class InspectionSkillLevelFindFormModule { }

export { InspectionSkillLevelFindFormModule };