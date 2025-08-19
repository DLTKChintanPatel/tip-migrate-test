import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
// MIGRATION: State files will be converted to Angular Router routes
// import { sfeDashboardState } from ...;
import { SfeDashboard } from "./sfeDashboard.component";
import { SkillPersonnelFindFormModule } from "../common/findFormAngular/skillPersonnelFindForm/skillPersonnelFindForm.module";
import { TipInfoDrilldownModule } from "../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { GridModule } from "../tipBasicComponents/grid/grid.module";
import { LoginIdFindFormModule } from '../common/findFormAngular/loginIdFindForm/loginIdFindForm.module';


@NgModule({
    imports: [
        CommonModule,
        SkillPersonnelFindFormModule,
        GenericCodeMaintenanceTabsModule,
        TipInfoDrilldownModule,
        GridModule,
        LoginIdFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([]),
    exports: [SfeDashboard],
    declarations: [ SfeDashboard ]
})

