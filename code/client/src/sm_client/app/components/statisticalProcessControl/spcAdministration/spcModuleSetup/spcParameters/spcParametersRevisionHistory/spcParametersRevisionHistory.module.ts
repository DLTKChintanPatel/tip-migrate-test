import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

// MIGRATION: UI-Router import disabled during Angular Router migration
// 
import { RouterModule } from "@angular/router";// MIGRATION: UI-Router state disabled during Angular Router migration
// 
// MIGRATION: State import disabled
// import {spcParametersRevisionHistoryState} from [state file];
import {SpcParametersRevisionHistory} from './spcParametersRevisionHistory.component';
import {GridModule} from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { DownloadModuleTypeSettingsModule } from 'src/sm_client/app/components/downloadModuleTypeSettings/downloadModuleTypeSettings.module';

@NgModule({
    imports: [
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        GridModule,
        DownloadModuleTypeSettingsModule,
        SpcParametersRevisionHistory
    ],
})
class SpcParametersRevisionHistoryModule {
}

export {SpcParametersRevisionHistoryModule};
