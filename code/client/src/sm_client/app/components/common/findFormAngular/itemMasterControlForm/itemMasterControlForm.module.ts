import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { FindFormModule } from "../genericFindForm/findForm.module";
import { FindFormButtonRowModule } from "../genericFindForm/findFormButtonRow/findFormButtonRow.module";
import { ItemMasterControlFindFormComponent } from "./itemMasterControlForm.component";
import { FindFormGridModule } from "../genericFindForm/findFormGrid/findFormGrid.module";
import { FindFormTextAttachmentModule } from "../genericFindForm/findFormTextAttachment/findFormTextAttachment.module";
import { TipInfoDrilldownModule } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.module';

@NgModule({
    imports: [
        FormsModule,
        FindFormModule,
        BrowserModule,
        FindFormButtonRowModule,
        FindFormGridModule,
        FindFormTextAttachmentModule,
        TipInfoDrilldownModule],
    declarations: [
        ItemMasterControlFindFormComponent
    ],
    exports: [
        ItemMasterControlFindFormComponent
    ],})
class ItemMasterControlFindFormModule { }

export { ItemMasterControlFindFormModule };