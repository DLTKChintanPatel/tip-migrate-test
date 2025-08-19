import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { fmeTypeListState } from ...;
import { CommonModule } from "@angular/common";
import { FmeTypeListComponent } from './fmeTypeList.component';
import { DownloadModuleTypeSettingsModule } from "../../../../../downloadModuleTypeSettings/downloadModuleTypeSettings.module";

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        DownloadModuleTypeSettingsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [FmeTypeListComponent],
    
})
class FmeTypeListModule {};
export { FmeTypeListModule };