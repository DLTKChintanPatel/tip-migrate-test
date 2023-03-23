import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { dataSegmentDetailState } from './dataSegmentDetail.state';
import { DataSegmentDetail } from './dataSegmentDetail.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { CommonModule } from '@angular/common';

@NgModule({
    imports: [
        CommonModule,
        // FormsModule,
        // TipAttributeDirectivesModule,
        // GenericCodeMaintenanceFormViewModule,
        UIRouterModule.forChild({
            states: [ dataSegmentDetailState ]
        }),
    ],
    declarations: [DataSegmentDetail]
})
class DataSegmentDetailModule { }

export { DataSegmentDetailModule };
