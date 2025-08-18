import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
// MIGRATION: State files will be converted to Angular Router routes
// import { gtMasterToolUsageState } from ...;
import { GtMasterToolUsageComponent } from "./gtMasterToolUsage.component";

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        GridModule
    ],
    declarations: [GtMasterToolUsageComponent],
})
class GtMasterToolUsageModule {};
export { GtMasterToolUsageModule };