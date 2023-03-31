import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { DataSegmentQueryModule } from './dataSegmentQuery/dataSegmentQuery.module';
import { DataSegmentListModule } from './dataSegmentList/dataSegmentList.module';
import { DataSegmentDetailModule } from './dataSegmentDetail/dataSegmentDetail.module';
import { DataSegment } from './dataSegment.component';
import { dataSegmentState } from './dataSegment.state';
import { FormsModule } from "@angular/forms";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        UIRouterModule.forChild({
            states: [ dataSegmentState ]
        }),
        DataSegmentQueryModule,
        DataSegmentListModule,
        DataSegmentDetailModule
    ],
    declarations: [DataSegment],
    entryComponents: []
})
class DataSegmentModule { }

export { DataSegmentModule };
