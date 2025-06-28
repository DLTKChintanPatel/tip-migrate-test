import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { gtMasterToolUsageState } from "./gtMasterToolUsage.state";
import { GtMasterToolUsageComponent } from "./gtMasterToolUsage.component";

@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [gtMasterToolUsageState]
        }),
        GridModule,
    ],
    declarations: [GtMasterToolUsageComponent],
})
class GtMasterToolUsageModule {};
export { GtMasterToolUsageModule };