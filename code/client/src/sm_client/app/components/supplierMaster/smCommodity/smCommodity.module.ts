import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxTextBoxModule } from "devextreme-angular";
import { TipInfoDrilldownModule } from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { SmCommodityComponent } from "./smCommodity.component";
import { smCommodityState } from "./smCommodity.state";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        DxTextBoxModule,
        TipInfoDrilldownModule,
        UIRouterModule.forChild({
          states: [smCommodityState]
        }),
    ],
    declarations: [SmCommodityComponent],
    exports: []
})
export class SmCommodityModule {}
