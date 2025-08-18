import { DataSegmentExportComponent } from './dataSegmentExport.component'
// MIGRATION: UI-Router import disabled during Angular Router migration
// import { UIRouterModule } from '@uirouter/angular';
// MIGRATION: State files will be converted to Angular Router routes
// import { dataSegmentExportState } from ...;
import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { RouterModule } from "@angular/router";
import { DataSegmentExportListModule } from "./dataSegmentExportList/dataSegmentExportList.module";

@NgModule({
    imports: [ 
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        DataSegmentExportListModule,],
    declarations: [DataSegmentExportComponent]
})
class DataSegmentExportModule { }
export { DataSegmentExportModule };