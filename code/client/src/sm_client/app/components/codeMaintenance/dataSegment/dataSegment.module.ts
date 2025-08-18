import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { DataSegmentQueryModule } from './dataSegmentQuery/dataSegmentQuery.module';
import { DataSegmentListModule } from './dataSegmentList/dataSegmentList.module';
import { DataSegmentDetailModule } from './dataSegmentDetail/dataSegmentDetail.module';
import { DataSegment } from './dataSegment.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { dataSegmentState } from ...;
import { FormsModule } from "@angular/forms";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        DataSegmentQueryModule,DataSegmentListModule,
        DataSegmentDetailModule
    ],
    declarations: [DataSegment],
    
})
class DataSegmentModule { }

export { DataSegmentModule };
