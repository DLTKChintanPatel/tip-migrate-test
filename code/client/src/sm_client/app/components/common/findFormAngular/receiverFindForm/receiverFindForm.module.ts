import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { FindFormModule } from "../genericFindForm/findForm.module";
import { FindFormButtonRowModule } from "../genericFindForm/findFormButtonRow/findFormButtonRow.module";
import { ReceiverFindFormComponent } from "./receiverFindForm.component";
import { FindFormGridModule } from "../genericFindForm/findFormGrid/findFormGrid.module";
import { DxCheckBoxModule } from 'devextreme-angular';
import { TipInfoDrilldownModule } from '../../tipInfoDrilldown/tipInfoDrilldown.module';

@NgModule({
    imports: [
        FormsModule,
        FindFormModule,
        BrowserModule,
        DxCheckBoxModule,
        FindFormButtonRowModule,
        FindFormGridModule,
        TipInfoDrilldownModule
    ],
    declarations: [
        ReceiverFindFormComponent
    ],
    exports: [
        ReceiverFindFormComponent
    ]
})
class ReceiverFindFormModule { }

export { ReceiverFindFormModule };