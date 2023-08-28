import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { fmeTypeListState } from "./fmeTypeList.state";
import { CommonModule } from "@angular/common";
import { FmeTypeListComponent } from './fmeTypeList.component';
import { DownloadModuleTypeSettingsModule } from "../../../../../downloadModuleTypeSettings/downloadModuleTypeSettings.module";

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        DownloadModuleTypeSettingsModule,
        UIRouterModule.forChild({
            states: [
                fmeTypeListState
            ]
        }),
    ],
    declarations: [FmeTypeListComponent],
    entryComponents: []
})
class FmeTypeListModule {};
export { FmeTypeListModule };