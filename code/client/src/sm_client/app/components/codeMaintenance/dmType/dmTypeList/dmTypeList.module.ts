import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
// Note: DownloadModuleTypeSettingsModule should be imported from proper module path if it exists
// import { DownloadModuleTypeSettingsModule } from './downloadModuleTypeSettings/downloadModuleTypeSettings.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        // DownloadModuleTypeSettingsModule, // Commented out until proper module path is identified
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./dmTypeList').then(m => m.DownloadModuleTypeSettingsModule)
  }
]),
        DmTypeList
    ],
})
export class DmTypeListModule {}