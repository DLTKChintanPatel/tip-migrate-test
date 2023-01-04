import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { FindFormModule } from "../findForm/findForm.module";
import { FindFormButtonRowModule } from "../findForm/findFormButtonRow/findFormButtonRow.module";
import { LoginIdFindFormComponent } from "./loginIdFindForm.component";
import { FindFormGridModule } from "../findForm/findFormGrid/findFormGrid.module";
import { TipAttributeDirectivesModule } from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { TipInfoDrilldownModule } from "../../tipInfoDrilldown/tipInfoDrilldown.module";

@NgModule({
    imports: [
        FormsModule,
        FindFormModule,
        BrowserModule,
        FindFormButtonRowModule,
        FindFormGridModule,
        TipAttributeDirectivesModule,
        TipInfoDrilldownModule,
    ],
    declarations: [
        LoginIdFindFormComponent
    ],
    exports: [
        LoginIdFindFormComponent
    ]
})
class LoginIdFindFormModule { }

export { LoginIdFindFormModule };