import { DataSegmentExportComponent } from './dataSegmentExport.component'
// MIGRATION: UI-Router import disabled during Angular Router migration
// // MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
// MIGRATION: UI-Router removed
import { NavigationService } from '../../services/navigation.service';

import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { RouterModule } from "@angular/router";
import { DataSegmentExportListModule } from './dataSegmentExport.component';

@NgModule({
    imports: [ 
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,

        DataSegmentExportListModule],
    declarations: [DataSegmentExportComponent],
})
class DataSegmentExportModule { }
export { DataSegmentExportModule };