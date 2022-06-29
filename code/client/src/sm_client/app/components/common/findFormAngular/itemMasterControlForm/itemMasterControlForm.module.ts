import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { FindFormModule } from "../findForm/findForm.module";
import { FindFormButtonRowModule } from "../findForm/findFormButtonRow/findFormButtonRow.module";
import { ItemMasterControlFindFormComponent } from "./itemMasterControlForm.component";
import { FindFormGridModule } from "../findForm/findFormGrid/findFormGrid.module";
import { FindFormTextAttachmentModule } from "../findForm/findFormTextAttachment/findFormTextAttachment.module";
import { TipInfoDrilldownModule } from "../../tipInfoDrilldown/tipInfoDrilldown.module";

@NgModule({
    imports: [
        FormsModule,
        FindFormModule,
        BrowserModule,
        FindFormButtonRowModule,
        FindFormGridModule,
        FindFormTextAttachmentModule,
        TipInfoDrilldownModule,
    ],
    declarations: [
        ItemMasterControlFindFormComponent
    ],
    exports: [
        ItemMasterControlFindFormComponent
    ]
})
class ItemMasterControlFindFormModule { }

export { ItemMasterControlFindFormModule };