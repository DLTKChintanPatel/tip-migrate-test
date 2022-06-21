import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { FindFormModule } from "../findForm/findForm.module";
import { FindFormButtonRowModule } from "../findForm/findFormButtonRow/findFormButtonRow.module";
import { ProcessFindFormComponent } from "./processFindForm.component";
import { FindFormGridModule } from "../findForm/findFormGrid/findFormGrid.module";
import { TipAttributeDirectivesModule } from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
    imports: [
        FormsModule,
        FindFormModule,
        BrowserModule,
        FindFormButtonRowModule,
        FindFormGridModule,
        TipAttributeDirectivesModule,
    ],
    declarations: [
        ProcessFindFormComponent
    ],
    exports: [
        ProcessFindFormComponent
    ]
})
class ProcessFindFormModule { }

export { ProcessFindFormModule };