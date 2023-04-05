import { NgModule } from "@angular/core";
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
        UIRouterModule.forChild({
            states: [ dataSegmentQueryState ]
        }),
    ],
    declarations: [ DataSegmentQuery ],
    entryComponents: [],
})

export class DataSegmentQueryModule { };