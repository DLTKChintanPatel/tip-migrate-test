import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { DataSegmentQueryModule } from './dataSegmentQuery/dataSegmentQuery.module';
import { DataSegmentListModule } from './dataSegmentList/dataSegmentList.module';
import { DataSegmentDetailModule } from './dataSegmentDetail/dataSegmentDetail.module';
import { DataSegment } from './dataSegment.component';
import { dataSegmentState } from './dataSegment.state';
import { FormsModule } from "@angular/forms";
import { TipNavigationBarModule } from "../../tipBasicComponents/tip-nav-bar/tip-nav-bar.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        UIRouterModule.forChild({
            states: [ dataSegmentState ]
        }),
        DataSegmentQueryModule,
        DataSegmentListModule,
        DataSegmentDetailModule,
        TipNavigationBarModule,
    ],
    declarations: [DataSegment],
    
})
class DataSegmentModule { }

export { DataSegmentModule };
