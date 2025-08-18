import {NgModule} from "@angular/core";
// MIGRATION: UI-Router import disabled during Angular Router migration
// import {UIRouterModule} from "@uirouter/angular";
import { RouterModule } from "@angular/router";// MIGRATION: UI-Router state disabled during Angular Router migration
// import {spcParametersRevisionHistoryState} from './spcParametersRevisionHistory.state';
import {SpcParametersRevisionHistory} from './spcParametersRevisionHistory.component';
import {GridModule} from "../../../../../tipBasicComponents/grid/grid.module";
import { DownloadModuleTypeSettingsModule } from "src/sm_client/app/components/downloadModuleTypeSettings/downloadModuleTypeSettings.module";

@NgModule({
    imports: [
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        GridModule
    ],
    declarations: [SpcParametersRevisionHistory]
})
class SpcParametersRevisionHistoryModule {
}

export {SpcParametersRevisionHistoryModule};
