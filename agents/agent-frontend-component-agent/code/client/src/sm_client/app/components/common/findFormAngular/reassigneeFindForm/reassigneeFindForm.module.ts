import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { FindFormModule } from "../genericFindForm/findForm.module";
import { FindFormButtonRowModule } from "../genericFindForm/findFormButtonRow/findFormButtonRow.module";
import { ReassigneeFindFormComponent } from "./reassigneeFindForm.component";
import { FindFormGridModule } from "../genericFindForm/findFormGrid/findFormGrid.module";
import { TipInfoDrilldownModule } from "../../tipInfoDrilldown/tipInfoDrilldown.module";
import { CommonModule } from '@angular/common'; 
import { ApprovalIdsModule } from "../approvalIds/approvalIds.module";
import { CommodityFindFormModule } from "../commodityFindForm/commodityFindForm.module";
import { ModelNumberFindFormModule } from "../modelNumberFindForm/modelNumberFindForm.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";


@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        FindFormModule,
        BrowserModule,
        FindFormButtonRowModule,
        FindFormGridModule,
        TipInfoDrilldownModule,
        CommonModule,
        ApprovalIdsModule,
        CommodityFindFormModule,
        ModelNumberFindFormModule,
        TipAttributeDirectivesModule
    ],
    declarations: [
        ReassigneeFindFormComponent
    ],
    exports: [
        ReassigneeFindFormComponent
    ]
})
class ReassigneeFindFormModule { }

export { ReassigneeFindFormModule };