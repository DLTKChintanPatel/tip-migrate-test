import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { CommonModule } from "@angular/common";
import { DownloadModuleTypeSettingsModule } from 'src/sm_client/app/components/downloadModuleTypeSettings/downloadModuleTypeSettings.module';

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        DownloadModuleTypeSettingsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./fmeTypeList.component').then(m => m.Component)
  }
]),
        FmeTypeListComponent
    ],
})
class FmeTypeListModule {};
export { FmeTypeListModule };