import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { processCodeListState } from './processCodeList.state';
import { ProcessCodeList } from './processCodeList.component';
import { GridModule } from '../../../tipBasicComponents/grid/grid.module';
import { CommonModule } from "@angular/common";

@NgModule({
    imports:[
        GridModule,
        CommonModule,
        UIRouterModule.forChild({
            states: [
                processCodeListState
            ],
        }),
    ],
    declarations: [ProcessCodeList],
})

export class ProcessCodeListModule { }