import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { FindFormModule } from "../genericFindForm/findForm.module";
import { FindFormButtonRowModule } from "../genericFindForm/findFormButtonRow/findFormButtonRow.module";
import { FedSupplyCodeFindFormComponent } from "./fedSupplyCodeFindForm.component";
import { FindFormGridModule } from "../genericFindForm/findFormGrid/findFormGrid.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
    imports: [
        BrowserModule,
        FormsModule,
		TipTrimSpaceModule,
        FindFormModule,
        FindFormButtonRowModule,
        FindFormGridModule,
        TipAttributeDirectivesModule
    ],
    declarations: [ FedSupplyCodeFindFormComponent ],
    exports: [ FedSupplyCodeFindFormComponent ]
})
class FedSupplyCodeFindFormModule { }

export { FedSupplyCodeFindFormModule };