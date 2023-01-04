import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { FindFormModule } from "../findForm/findForm.module";
import { FindFormButtonRowModule } from "../findForm/findFormButtonRow/findFormButtonRow.module";
import { DataSegmentFindFormComponent } from "./dataSegmentFindForm.component";
import { FindFormGridModule } from "../findForm/findFormGrid/findFormGrid.module";
import { TipAttributeDirectivesModule } from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { CommonModule } from "@angular/common";
import { DxCheckBoxModule } from "devextreme-angular";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        FindFormModule,
        BrowserModule,
        FindFormButtonRowModule,
        FindFormGridModule,
        TipAttributeDirectivesModule,
        DxCheckBoxModule,
    ],
    declarations: [
        DataSegmentFindFormComponent
    ],
    exports: [
        DataSegmentFindFormComponent
    ]
})
class DataSegmentFindFormModule { }

export { DataSegmentFindFormModule };