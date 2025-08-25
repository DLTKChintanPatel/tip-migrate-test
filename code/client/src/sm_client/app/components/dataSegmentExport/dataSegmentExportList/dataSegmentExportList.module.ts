import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { DataSegmentExportListComponent } from "./dataSegmentExportList.component";
import { CommonModule } from "@angular/common";
import { QueryBuilderModule } from "src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.module";

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        QueryBuilderModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([]),
        DataSegmentExportListComponent  // Import standalone component
    ],
    declarations: [
        // DataSegmentExportListComponent removed - standalone components cannot be declared
    ],
    exports: [
        DataSegmentExportListComponent
    ]
})
export class DataSegmentExportListModule{}