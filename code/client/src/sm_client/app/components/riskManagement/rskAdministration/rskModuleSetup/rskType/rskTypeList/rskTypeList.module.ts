import { NgModule  } from "@angular/core";
import { RouterModule } from '@angular/router';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

// MIGRATION: Replacing UI-Router with Angular Router
// 
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { RskTypeListComponent } from "./rskTypeList.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { DownloadModuleTypeSettingsModule } from "src/sm_client/app/components/downloadModuleTypeSettings/downloadModuleTypeSettings.module";
import { CommonModule } from "@angular/common";
// Removed duplicate RouterModule import

@NgModule({
    imports: [
        GridModule,
        CommonModule,
        DownloadModuleTypeSettingsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        RskTypeListComponent
    ],
})
class RskTypeListModule { }

export { RskTypeListModule };
