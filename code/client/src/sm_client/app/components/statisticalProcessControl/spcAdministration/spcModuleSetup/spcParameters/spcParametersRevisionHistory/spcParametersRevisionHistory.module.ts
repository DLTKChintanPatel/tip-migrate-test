import {NgModule} from "@angular/core";
import {UIRouterModule} from "@uirouter/angular";
import {spcParametersRevisionHistoryState} from './spcParametersRevisionHistory.state';
import {SpcParametersRevisionHistory} from './spcParametersRevisionHistory.component';
import {GridModule} from "../../../../../tipBasicComponents/grid/grid.module";
import { DownloadModuleTypeSettingsModule } from "src/sm_client/app/components/downloadModuleTypeSettings/downloadModuleTypeSettings.module";

@NgModule({
    imports: [
        UIRouterModule.forChild({
            states: [
                spcParametersRevisionHistoryState
            ]
        }),
        GridModule,
        DownloadModuleTypeSettingsModule,
    ],
    declarations: [SpcParametersRevisionHistory]
})
class SpcParametersRevisionHistoryModule {
}

export {SpcParametersRevisionHistoryModule};
