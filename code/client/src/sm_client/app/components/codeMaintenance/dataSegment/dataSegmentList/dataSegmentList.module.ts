import { NgModule } from "@angular/core";
import { RouterModule } from "@angular/router";
import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router import disabled during Angular Router migration
// import { UIRouterModule } from '@uirouter/angular';
import { DataSegmentList } from "./dataSegmentList.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { dataSegmentListState } from ...;
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ DataSegmentList ],
    
})

export class DataSegmentListModule { };