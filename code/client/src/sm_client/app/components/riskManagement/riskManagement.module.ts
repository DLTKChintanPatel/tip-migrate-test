import {NgModule} from "@angular/core";
import {CommonModule} from "@angular/common";
import {RskReportsModule} from "./rskReports/rskReports.module";
import { TipInfoDrilldownModule } from "../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { GridComponent } from "../tipBasicComponents/grid/grid.component";
import { DataSegmentFindFormModule } from "../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import { TipDownloadFileModule } from "../tipBasicComponents/tip-download-file/tip-download-file.module";

@NgModule({
    imports: [
        CommonModule,
        RskReportsModule,
        GridComponent,
        TipInfoDrilldownModule,
        TipDownloadFileModule,
        DataSegmentFindFormModule,
    ],
    declarations: [],
})

export class RiskManagementModule {};