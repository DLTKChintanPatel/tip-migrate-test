import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";

// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { ApqProcessReportTypeList } from './apqProcessReportTypeList.component';
import {GenericCodeMaintenanceListModule} from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';

@NgModule({
    imports: [
        GridModule,
        GenericCodeMaintenanceListModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        ApqProcessReportTypeList
    ],
})
class ApqProcessReportTypeListModule { }

export { ApqProcessReportTypeListModule };
