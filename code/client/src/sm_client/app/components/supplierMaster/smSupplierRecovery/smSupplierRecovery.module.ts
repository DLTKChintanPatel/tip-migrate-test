import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxTextBoxModule } from "devextreme-angular";
import { TipInfoDrilldownModule } from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { SmSupplierRecoveryComponent } from "./smSupplierRecovery.component";
import { smSupplierRecoveryState } from "./smSupplierRecovery.state";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        DxTextBoxModule,
        TipInfoDrilldownModule,
        UIRouterModule.forChild({
          states: [smSupplierRecoveryState]
        }),
    ],
    declarations: [SmSupplierRecoveryComponent],
    exports: []
})
export class SmSupplierRecoveryModule {}
