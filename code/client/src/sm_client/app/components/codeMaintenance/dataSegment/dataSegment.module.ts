import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { DataSegmentQueryModule } from './dataSegmentQuery/dataSegmentQuery.module';
import { DataSegmentListModule } from './dataSegmentList/dataSegmentList.module';
import { DataSegmentFormViewModule } from './dataSegmentFormView/dataSegmentFormView.module';
import { DataSegment } from './dataSegment.component';
import { dataSegmentState } from './dataSegment.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                dataSegmentState
            ]
        }),
        DataSegmentQueryModule,
        DataSegmentListModule,
        DataSegmentFormViewModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule
    ],
    declarations: [DataSegment],
    entryComponents: []
})
class DataSegmentModule { }

export { DataSegmentModule };
