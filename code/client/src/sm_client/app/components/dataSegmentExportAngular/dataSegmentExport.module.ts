import { DataSegmentExportComponent } from './dataSegmentExport.component'
import { UIRouterModule } from '@uirouter/angular';
import { dataSegmentExportState } from './dataSegmentExport.state';
import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { DataSegmentExportListModule } from "./dataSegmentExportList/dataSegmentExportList.module";

@NgModule({
    imports: [ 
        CommonModule,
        UIRouterModule.forChild({
            states: [
                dataSegmentExportState
            ]
        }),
        DataSegmentExportListModule
    ],
    declarations: [DataSegmentExportComponent]
})
class DataSegmentExportModule { }
export { DataSegmentExportModule };