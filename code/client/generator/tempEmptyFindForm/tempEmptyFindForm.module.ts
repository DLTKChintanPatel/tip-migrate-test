import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { FindFormModule } from "src/sm_client/app/components/common/findForm/genericFindForm/findForm.module";
import { FindFormButtonRowModule } from "src/sm_client/app/components/common/findForm/genericFindForm/findFormButtonRow/findFormButtonRow.module";
import { TempEmptyFindFormComponent } from "./tempEmptyFindForm.component";
import { FindFormGridModule } from "src/sm_client/app/components/common/findForm/genericFindForm/findFormGrid/findFormGrid.module";

@NgModule({
    imports: [
        FormsModule,
        FindFormModule,
        BrowserModule,
        FindFormButtonRowModule,
        FindFormGridModule,
    ],
    declarations: [
        TempEmptyFindFormComponent
    ],
    exports: [
        TempEmptyFindFormComponent
    ]
})
class TempEmptyFindFormModule { }

export { TempEmptyFindFormModule };