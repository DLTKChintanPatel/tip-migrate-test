import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { sfeDashboardState } from './sfeDashboard.state';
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
        UIRouterModule.forChild({
            states: [
                sfeDashboardState
            ]
        }),
    ],
    exports: [SfeDashboard],
    declarations: [ SfeDashboard ]
})

export class SfeDashboardModule {};