import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

// MIGRATION: State files will be converted to Angular Router routes
// import { recordLockListState } from ...;
import { RecordLockList } from './recordLockList.component';
import { GridModule } from '../../../tipBasicComponents/grid/grid.module';
import { CommonModule } from "@angular/common";

@NgModule({
    imports:[
        GridModule,
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [RecordLockList],
})

export class RecordLockListModule { }