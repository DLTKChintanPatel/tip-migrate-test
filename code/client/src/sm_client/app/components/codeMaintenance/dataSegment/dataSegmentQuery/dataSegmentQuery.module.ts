import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from "@angular/common";
import { UIRouterModule } from '@uirouter/angular';
import { DataSegmentQuery } from "./dataSegmentQuery.component";
import { dataSegmentQueryState } from "./dataSegmentQuery.state";
import { DxCheckBoxModule } from "devextreme-angular/ui/check-box";
import { FormsModule } from "@angular/forms";

@NgModule({
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FormsModule,
		TipTrimSpaceModule,
        UIRouterModule.forChild({
            states: [ dataSegmentQueryState ]
        }),
    ],
    declarations: [ DataSegmentQuery ],
    
})

export class DataSegmentQueryModule { };