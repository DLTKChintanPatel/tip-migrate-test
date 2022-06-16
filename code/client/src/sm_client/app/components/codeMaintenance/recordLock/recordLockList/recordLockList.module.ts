import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { recordLockListState } from './recordLockList.state';
import { RecordLockList } from './recordLockList.component';
import { GridModule } from '../../../tipBasicComponents/grid/grid.module';
import { CommonModule } from "@angular/common";

@NgModule({
    imports:[
        GridModule,
        CommonModule,
        UIRouterModule.forChild({
            states: [
                recordLockListState
            ],
        }),
    ],
    declarations: [RecordLockList],
})

export class RecordLockListModule { }