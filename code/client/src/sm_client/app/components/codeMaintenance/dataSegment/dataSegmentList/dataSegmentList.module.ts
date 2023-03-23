import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from '@uirouter/angular';
import { DataSegmentList } from "./dataSegmentList.component";
import { dataSegmentListState } from "./dataSegmentList.state";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        UIRouterModule.forChild({
            states: [ dataSegmentListState ]
        }),
    ],
    declarations: [ DataSegmentList ],
    entryComponents: [],
})

export class DataSegmentListModule { };