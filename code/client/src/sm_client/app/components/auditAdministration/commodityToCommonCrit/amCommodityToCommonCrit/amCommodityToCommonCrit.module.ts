import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxTextBoxModule } from "devextreme-angular";
import { CommonCriteriaFindFormModule } from "../../../common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { AmCommodityToCommonCrit } from "./amCommodityToCommonCrit.component";
import { commoditytocommoncritState } from "./amCommodityToCommonCrit.state";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        DxTextBoxModule,
        CommonCriteriaFindFormModule,
        UIRouterModule.forChild({
            states: [ commoditytocommoncritState ],
        }),
    ],
    declarations: [ AmCommodityToCommonCrit ]
})
class AmCommodityToCommonCritModule { }

export { AmCommodityToCommonCritModule };