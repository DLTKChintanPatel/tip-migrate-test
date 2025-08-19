import { NgModule } from "@angular/core";
import { RouterModule } from "@angular/router";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router import disabled during Angular Router migration
// import { UIRouterModule } from '@uirouter/angular';
import { DataSegmentQuery } from "./dataSegmentQuery.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { dataSegmentQueryState } from ...;
import { DxCheckBoxModule } from "devextreme-angular/ui/check-box";
import { FormsModule } from "@angular/forms";

@NgModule({
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FormsModule,
		TipTrimSpaceModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ DataSegmentQuery ],
    
})

export class DataSegmentQueryModule { };