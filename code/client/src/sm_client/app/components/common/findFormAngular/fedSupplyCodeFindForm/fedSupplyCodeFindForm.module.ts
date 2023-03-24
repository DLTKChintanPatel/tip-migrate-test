import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { FindFormModule } from "../findForm/findForm.module";
import { FindFormButtonRowModule } from "../findForm/findFormButtonRow/findFormButtonRow.module";
import { FedSupplyCodeFindFormComponent } from "./fedSupplyCodeFindForm.component";
import { FindFormGridModule } from "../findForm/findFormGrid/findFormGrid.module";
import { TipInfoDrilldownModule } from "../../tipInfoDrilldown/tipInfoDrilldown.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
    imports: [
        BrowserModule,
        FormsModule,
        FindFormModule,
        FindFormButtonRowModule,
        FindFormGridModule,
        TipInfoDrilldownModule,
        TipAttributeDirectivesModule
    ],
    declarations: [
        FedSupplyCodeFindFormComponent
    ],
    exports: [
        FedSupplyCodeFindFormComponent
    ]
})
class FedSupplyCodeFindFormModule { }

export { FedSupplyCodeFindFormModule };