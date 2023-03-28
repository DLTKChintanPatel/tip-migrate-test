import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { dataSegmentDetailState } from './dataSegmentDetail.state';
import { DataSegmentDetail } from './dataSegmentDetail.component';
import { CommonModule } from '@angular/common';

@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [ dataSegmentDetailState ]
        }),
    ],
    declarations: [DataSegmentDetail]
})
class DataSegmentDetailModule { }

export { DataSegmentDetailModule };
