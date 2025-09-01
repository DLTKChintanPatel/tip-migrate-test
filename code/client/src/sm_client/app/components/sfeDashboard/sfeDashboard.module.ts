import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../services/navigation.service';

import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";// MIGRATION: Replacing UI-Router with Angular Router
// 
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { SkillPersonnelFindFormModule } from "src/sm_client/app/components/common/findFormAngular/skillPersonnelFindForm/skillPersonnelFindForm.module";
import { TipInfoDrilldownModule } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.module";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';

@NgModule({
    imports: [
        CommonModule,
        SkillPersonnelFindFormModule,
        GenericCodeMaintenanceTabsModule,
        TipInfoDrilldownModule,
        GridModule,
        LoginIdFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./sfeDashboard').then(m => m., )
  }
]),
        SfeDashboard
    ],
    exports: [],
})
class SfeDashboardModule { }

export { SfeDashboardModule };

