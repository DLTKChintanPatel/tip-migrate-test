import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxTextBoxModule } from "devextreme-angular";
import { TipInfoDrilldownModule } from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { SmProcessCapabilityComponent } from "./smProcessCapability.component";
import { smProcessCapabilityState } from "./smProcessCapability.state";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        DxTextBoxModule,
        TipInfoDrilldownModule,
        UIRouterModule.forChild({
          states: [smProcessCapabilityState]
        }),
    ],
    declarations: [SmProcessCapabilityComponent],
    exports: []
})
export class SmProcessCapabilityModule {}
