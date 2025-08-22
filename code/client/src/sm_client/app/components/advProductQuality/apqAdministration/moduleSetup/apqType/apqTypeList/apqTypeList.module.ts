import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";

// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { ApqTypeList } from './apqTypeList.component';
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { DownloadModuleTypeSettingsModule } from "src/sm_client/app/components/downloadModuleTypeSettings/downloadModuleTypeSettings.module";
import { CommonModule } from '@angular/common';

@NgModule({
    imports: [
        GridModule,
        CommonModule,
        DownloadModuleTypeSettingsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        ApqTypeList
    ],
})
class ApqTypeListModule { }

export { ApqTypeListModule };
