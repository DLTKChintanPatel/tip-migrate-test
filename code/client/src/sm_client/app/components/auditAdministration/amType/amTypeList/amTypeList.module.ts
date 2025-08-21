import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// // MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { AmTypeListComponent } from './amTypeList.component';
import { DownloadModuleTypeSettingsModule } from '../../../downloadModuleTypeSettings/downloadModuleTypeSettings.module';

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        DownloadModuleTypeSettingsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [AmTypeListComponent],})
class AmTypeListModule {};

export { AmTypeListModule };