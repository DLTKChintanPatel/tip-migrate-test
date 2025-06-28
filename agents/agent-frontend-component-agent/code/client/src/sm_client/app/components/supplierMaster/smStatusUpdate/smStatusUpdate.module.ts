import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipInfoDrilldownModule } from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { SmStatusUpdateComponent } from "./smStatusUpdate.component";
import { smStatusUpdateState } from "./smStatusUpdate.state";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        TipInfoDrilldownModule,
        UIRouterModule.forChild({
        states: [
            smStatusUpdateState
        ]
        }),
    ],
    declarations: [
        SmStatusUpdateComponent
    ],
    exports: [
    ]
})
export class SmStatusUpdateModule {}