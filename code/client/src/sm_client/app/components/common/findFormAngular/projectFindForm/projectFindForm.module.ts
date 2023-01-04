import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { FindFormModule } from "../findForm/findForm.module";
import { FindFormButtonRowModule } from "../findForm/findFormButtonRow/findFormButtonRow.module";
import { ProjectFindFormComponent } from "./projectFindForm.component";
import { FindFormGridModule } from "../findForm/findFormGrid/findFormGrid.module";
import { TipAttributeDirectivesModule } from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { DxCheckBoxModule } from "devextreme-angular";

@NgModule({
    imports: [
        FormsModule,
        FindFormModule,
        BrowserModule,
        FindFormButtonRowModule,
        FindFormGridModule,
        TipAttributeDirectivesModule,
        DxCheckBoxModule,
    ],
    declarations: [
        ProjectFindFormComponent
    ],
    exports: [
        ProjectFindFormComponent
    ]
})
class ProjectFindFormModule { }

export { ProjectFindFormModule };